import type { ReactNode } from "react";
import { jereSocialLinks, type JereSocialId } from "@/app/lib/jereSocial";

// Inline icons keep these as plain links: no third-party scripts, widgets or cookies.
const icons: Record<JereSocialId, ReactNode> = {
  tiktok: <path fill="currentColor" d="M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z" />,
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </g>
  ),
  facebook: <path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.5H7.8V14h2.7v8z" />,
  youtube: <path fill="currentColor" fillRule="evenodd" d="M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm5 4v6l5-3z" />,
};

/** Links to Jèrè's social accounts. Pass `only` to show some of them. */
export default function JereSocialLinks({ only, className = "" }: { only?: readonly JereSocialId[]; className?: string }) {
  const links = only ? jereSocialLinks.filter((link) => only.includes(link.id)) : jereSocialLinks;
  return (
    <ul className={`flex flex-wrap gap-x-5 text-sm font-semibold ${className}`}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`jèrè on ${link.label}`}
            className="inline-flex min-h-11 min-w-11 items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">{icons[link.id]}</svg>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
