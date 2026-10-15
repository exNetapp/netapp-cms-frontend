import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or has moved.</p>
      <p><Link className="btn" href="/">Back to home</Link></p>
    </section>
  );
}
