"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { FormField, FormSchema } from "@/lib/types";

type Advisor = { name: string; linkedin_url: string; expertise: string };
type Errors = Record<string, string[]>;
type Phase = "loading" | "ready" | "submitting" | "done" | "closed" | "unavailable";

const PHONE = /^\+?[\d\s().-]{7,20}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DECK_EXTENSIONS = ["pdf", "ppt", "pptx"];

declare global {
  interface Window { grecaptcha?: any; hcaptcha?: any }
}

function isUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/** The same rules the server applies, so people get instant feedback. The server still checks everything again. */
function check(field: FormField, value: string, file: File | null | undefined, maxMb: number): string | null {
  if (field.kind === "file") {
    if (!file) return field.required ? "This field is required." : null;
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!DECK_EXTENSIONS.includes(extension)) return "Only PDF, PPT or PPTX files are allowed.";
    if (file.size > maxMb * 1024 * 1024) return `The file is larger than ${maxMb} MB.`;
    return null;
  }
  const text = value.trim();
  if (!text) return field.required ? "This field is required." : null;
  if (text.length > field.max_length) return `Please keep this under ${field.max_length} characters.`;
  if (field.kind === "email" && !EMAIL.test(text)) return "Enter a valid email address.";
  if (field.kind === "tel" && !PHONE.test(text)) return "Enter a valid phone number.";
  if (field.kind === "url" && !isUrl(text)) return "Enter a full web address starting with https://";
  if ((field.kind === "radio" || field.kind === "select") && !field.choices.some((c) => c.value === text)) return "Choose one of the options.";
  return null;
}

interface Props {
  schemaUrl: string;
  submitUrl: string;
  successMessage?: string;
  submitLabel?: string;
}

export default function FormRunner({ schemaUrl, submitUrl, successMessage, submitLabel = "Submit" }: Props) {
  const [schema, setSchema] = useState<FormSchema | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [values, setValues] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [step, setStep] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [result, setResult] = useState<{ message: string; reference?: string } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const captchaBox = useRef<HTMLDivElement>(null);
  const draftKey = schema ? `form-draft:${schema.version}` : "";

  const loadSchema = useCallback(async () => {
    try {
      const response = await fetch(schemaUrl, { cache: "no-store" });
      if (response.status === 404) return setPhase("unavailable");
      if (!response.ok) throw new Error();
      const data = (await response.json()) as FormSchema;
      setSchema(data);
      setPhase(data.open === false ? "closed" : "ready");
    } catch {
      setPhase("unavailable");
    }
  }, [schemaUrl]);

  useEffect(() => { loadSchema(); }, [loadSchema]);

  // Restore and save a draft of the text answers, so a refresh does not lose a long form (files cannot be saved).
  useEffect(() => {
    if (!draftKey) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
      if (saved) { setValues(saved.values ?? {}); setAdvisors(saved.advisors ?? []); }
    } catch { /* ignore a corrupt draft */ }
  }, [draftKey]);
  useEffect(() => {
    if (!draftKey || phase === "done") return;
    const timer = setTimeout(() => {
      try { sessionStorage.setItem(draftKey, JSON.stringify({ values, advisors })); } catch { /* storage full or blocked */ }
    }, 400);
    return () => clearTimeout(timer);
  }, [draftKey, values, advisors, phase]);

  // CAPTCHA widget, shown on the last step only, when the site has been given a key.
  const lastStep = schema ? step === schema.steps.length - 1 : false;
  useEffect(() => {
    if (!schema || !lastStep || !schema.captcha.provider || !schema.captcha.site_key || !captchaBox.current) return;
    const { provider, site_key } = schema.captcha;
    const api = () => (provider === "recaptcha" ? window.grecaptcha : window.hcaptcha);
    const draw = () => {
      if (!captchaBox.current || captchaBox.current.childElementCount > 0) return;
      api().render(captchaBox.current, {
        sitekey: site_key,
        callback: (token: string) => setCaptchaToken(token),
        "expired-callback": () => setCaptchaToken(""),
      });
    };
    if (api()?.render) return draw();
    const src = provider === "recaptcha" ? "https://www.google.com/recaptcha/api.js?render=explicit" : "https://js.hcaptcha.com/1/api.js?render=explicit";
    const script = document.createElement("script");
    script.src = src; script.async = true; script.onload = () => setTimeout(draw, 200);
    document.head.appendChild(script);
  }, [schema, lastStep]);

  const fields = useMemo(() => schema?.steps.flatMap((s) => s.fields) ?? [], [schema]);
  const setValue = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => { const next = { ...e }; delete next[name]; return next; });
  };

  const validate = (stepFields: FormField[]): Errors => {
    const found: Errors = {};
    for (const f of stepFields) {
      if (f.kind === "advisors") {
        const bad = advisors.findIndex((a) => a.linkedin_url.trim() && !isUrl(a.linkedin_url.trim()));
        if (bad >= 0) found[f.name] = [`Advisor ${bad + 1}: enter a full web address starting with https://`];
        continue;
      }
      const message = check(f, values[f.name] ?? "", files[f.name], schema?.max_file_mb ?? 10);
      if (message) found[f.name] = [message];
    }
    return found;
  };

  const focusFirstError = (found: Errors) => {
    const first = fields.find((f) => found[f.name]);
    if (first) setTimeout(() => document.getElementById(`f-${first.name}`)?.focus(), 50);
  };

  const goTo = (index: number) => { setStep(index); setTimeout(() => heading.current?.focus(), 50); };

  const next = () => {
    if (!schema) return;
    const found = validate(schema.steps[step].fields);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(found);
    setFormError("");
    goTo(step + 1);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!schema) return;
    if (!lastStep) return next();
    const found = validate(fields);
    if (Object.keys(found).length) {
      setErrors(found);
      const badStep = schema.steps.findIndex((s) => s.fields.some((f) => found[f.name]));
      goTo(badStep);
      return focusFirstError(found);
    }
    if (schema.captcha.provider && schema.captcha.site_key && !captchaToken) {
      setFormError("Please tick the 'I am not a robot' box.");
      return;
    }
    setPhase("submitting"); setFormError(""); setErrors({});

    const body = new FormData();
    for (const f of fields) {
      if (f.kind === "file") { const file = files[f.name]; if (file) body.append(f.name, file); }
      else if (f.kind === "advisors") body.append("advisors", JSON.stringify(advisors.filter((a) => a.name.trim())));
      else body.append(f.name, (values[f.name] ?? "").trim());
    }
    body.append("form_token", schema.token);
    body.append("captcha_token", captchaToken);
    body.append("website", honeypot);

    try {
      const response = await fetch(submitUrl, { method: "POST", body });
      const data = await response.json().catch(() => ({}));
      if (response.status === 201) {
        try { sessionStorage.removeItem(draftKey); } catch { /* ignore */ }
        setResult({ message: successMessage || data.message || "Thank you!", reference: data.reference });
        setPhase("done");
        return window.scrollTo({ top: 0, behavior: "smooth" });
      }
      const serverErrors: Errors = data.errors ?? {};
      const general = serverErrors._form?.join(" ") ?? "";
      delete serverErrors._form;
      setErrors(serverErrors);
      setFormError(response.status === 429 ? "You have submitted several times already. Please try again in an hour." : general || (Object.keys(serverErrors).length ? "Please fix the highlighted answers." : "Something went wrong. Please try again."));
      if (Object.keys(serverErrors).length) {
        goTo(Math.max(0, schema.steps.findIndex((s) => s.fields.some((f) => serverErrors[f.name]))));
        focusFirstError(serverErrors);
      }
      if (response.status === 410) setPhase("closed"); else setPhase("ready");
      if (/expired|too fast/i.test(general)) loadSchema();  // fetch a fresh token, keep the answers
      setCaptchaToken("");
      if (window.grecaptcha?.reset) try { window.grecaptcha.reset(); } catch { /* ignore */ }
      if (window.hcaptcha?.reset) try { window.hcaptcha.reset(); } catch { /* ignore */ }
    } catch {
      setPhase("ready");
      setFormError("We could not send your answers. Please check your connection and try again.");
    }
  };

  if (phase === "loading") return <p role="status">Loading the form…</p>;
  if (phase === "unavailable") return <p className="form-note" role="alert">This form is not available right now. Please try again later or write to us by email.</p>;
  if (phase === "closed") return <p className="form-note" role="status">Registration for this event has closed.</p>;
  if (phase === "done" && result) {
    return (
      <div className="form-success" role="status">
        <h3 ref={heading} tabIndex={-1}>Thank you</h3>
        <p>{result.message}</p>
        {result.reference && <p><strong>Your reference: {result.reference}</strong></p>}
      </div>
    );
  }
  if (!schema) return null;

  const current = schema.steps[step];
  const busy = phase === "submitting";
  const multi = schema.steps.length > 1;

  const renderField = (f: FormField) => {
    const id = `f-${f.name}`;
    const problem = errors[f.name]?.join(" ");
    const described = [f.help_text ? `h-${f.name}` : "", problem ? `e-${f.name}` : ""].filter(Boolean).join(" ") || undefined;
    const common = { id, name: f.name, "aria-invalid": problem ? true : undefined, "aria-describedby": described, required: f.required } as const;

    let control;
    if (f.kind === "textarea") {
      control = <textarea {...common} rows={4} maxLength={f.max_length} value={values[f.name] ?? ""} onChange={(e) => setValue(f.name, e.target.value)} />;
    } else if (f.kind === "radio") {
      control = (
        <div role="radiogroup" aria-labelledby={`l-${f.name}`} className="radios">
          {f.choices.map((c, i) => (
            <label key={c.value} className="radio">
              <input type="radio" id={i === 0 ? id : undefined} name={f.name} value={c.value} checked={values[f.name] === c.value}
                     aria-invalid={problem ? true : undefined} onChange={() => setValue(f.name, c.value)} /> {c.label}
            </label>
          ))}
        </div>
      );
    } else if (f.kind === "select") {
      control = (
        <select {...common} value={values[f.name] ?? ""} onChange={(e) => setValue(f.name, e.target.value)}>
          <option value="">Choose…</option>
          {f.choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      );
    } else if (f.kind === "file") {
      const file = files[f.name];
      control = (
        <>
          <input {...common} type="file" accept=".pdf,.ppt,.pptx"
                 onChange={(e) => { setFiles((x) => ({ ...x, [f.name]: e.target.files?.[0] ?? null })); setValue(f.name, ""); }} />
          {file && <span className="file-name">{file.name} ({(file.size / 1048576).toFixed(1)} MB)</span>}
        </>
      );
    } else if (f.kind === "advisors") {
      control = (
        <div className="advisors" id={id} tabIndex={-1}>
          {advisors.map((a, i) => (
            <fieldset key={i} className="advisor">
              <legend>Advisor {i + 1}</legend>
              <input aria-label={`Advisor ${i + 1} name`} placeholder="Name" maxLength={200} value={a.name}
                     onChange={(e) => setAdvisors(advisors.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
              <input aria-label={`Advisor ${i + 1} LinkedIn address`} placeholder="LinkedIn address (https://…)" maxLength={500} value={a.linkedin_url}
                     onChange={(e) => setAdvisors(advisors.map((x, j) => (j === i ? { ...x, linkedin_url: e.target.value } : x)))} />
              <input aria-label={`Advisor ${i + 1} expertise`} placeholder="Area of expertise" maxLength={300} value={a.expertise}
                     onChange={(e) => setAdvisors(advisors.map((x, j) => (j === i ? { ...x, expertise: e.target.value } : x)))} />
              <button type="button" className="btn btn--outline" onClick={() => setAdvisors(advisors.filter((_, j) => j !== i))}>Remove advisor {i + 1}</button>
            </fieldset>
          ))}
          {advisors.length < (f.maximum ?? 5) && (
            <button type="button" className="btn btn--outline" onClick={() => setAdvisors([...advisors, { name: "", linkedin_url: "", expertise: "" }])}>
              + Add an advisor
            </button>
          )}
        </div>
      );
    } else {
      const type = f.kind === "email" ? "email" : f.kind === "tel" ? "tel" : f.kind === "url" ? "url" : "text";
      const auto = { email: "email", tel: "tel", url: "url" }[f.kind as string] ?? (f.name === "name" || f.name === "full_name" ? "name" : "off");
      control = <input {...common} type={type} autoComplete={auto} maxLength={f.max_length} value={values[f.name] ?? ""} onChange={(e) => setValue(f.name, e.target.value)} />;
    }

    return (
      <div key={f.name} className={`field${problem ? " field--error" : ""}`}>
        <label id={`l-${f.name}`} htmlFor={f.kind === "radio" || f.kind === "advisors" ? undefined : id}>
          {f.label}{f.required && <span aria-hidden="true"> *</span>}
        </label>
        {f.help_text && <small id={`h-${f.name}`}>{f.help_text}</small>}
        {control}
        {problem && <div id={`e-${f.name}`} className="field-error" role="alert">{problem}</div>}
      </div>
    );
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      {multi && (
        <ol className="steps" aria-label="Progress">
          {schema.steps.map((s, i) => (
            <li key={s.title} aria-current={i === step ? "step" : undefined} className={i < step ? "done" : undefined}>
              <span>{i + 1}</span> {s.title}
            </li>
          ))}
        </ol>
      )}
      <fieldset disabled={busy} className="form-step">
        <legend><h3 ref={heading} tabIndex={-1}>{multi ? `Step ${step + 1} of ${schema.steps.length}: ${current.title}` : current.title}</h3></legend>
        {current.fields.map(renderField)}
        {/* Honeypot: invisible to people. Bots fill it in and are quietly ignored. */}
        <div className="hp" aria-hidden="true">
          <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
        </div>
        {lastStep && schema.captcha.provider && schema.captcha.site_key && <div ref={captchaBox} className="captcha" />}
      </fieldset>

      {formError && <div className="form-error" role="alert">{formError}</div>}

      <div className="form-actions">
        {step > 0 && <button type="button" className="btn btn--outline" disabled={busy} onClick={() => goTo(step - 1)}>Back</button>}
        {lastStep
          ? <button type="submit" className="btn" disabled={busy}>{busy ? "Sending…" : submitLabel}</button>
          : <button type="button" className="btn" onClick={next}>Next</button>}
      </div>
    </form>
  );
}
