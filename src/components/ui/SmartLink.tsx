import type { ReactNode } from "react";

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
  newTab?: boolean;
  ariaLabel?: string;
  id?: string;
}

/**
 * Plain links on purpose. The page animations (carousels, scroll effects, map) are started once
 * when a page loads, exactly like the original site, so every click is a normal page load.
 */
export default function SmartLink({ href, className, children, newTab, ariaLabel, id }: Props) {
  const external = /^https?:/i.test(href);
  const blank = newTab || external;
  return (
    <a id={id} href={href} className={className} aria-label={ariaLabel}
       target={blank ? "_blank" : undefined} rel={blank ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  );
}
