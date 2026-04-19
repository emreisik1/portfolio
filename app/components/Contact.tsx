"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import SectionHeading from "./SectionHeading";
import { fadeUp, staggerContainer } from "./motion";

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: "email" | "linkedin" | "instagram" | "github";
};

type Props = {
  status: string;
  links: ContactLink[];
  legalHref: string;
  name: string;
};

function Icon({ kind }: { kind: ContactLink["icon"] }): ReactNode {
  const common = "h-5 w-5";
  if (kind === "email") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={common}
        aria-hidden="true"
      >
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.75h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-4v-5.6c0-1.34-.02-3.07-1.87-3.07-1.88 0-2.17 1.46-2.17 2.97V21h-4V9Z" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={common}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.38 6.84 9.74.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.12-1.49-1.12-1.49-.91-.64.07-.62.07-.62 1.01.07 1.54 1.06 1.54 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.04A9.34 9.34 0 0 1 12 6.83c.85.01 1.71.12 2.5.34 1.9-1.31 2.74-1.04 2.74-1.04.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.74 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

export default function Contact({ status, links, legalHref, name }: Props) {
  return (
    <section id="contact" className="px-4 pb-16 pt-24 sm:pt-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-3xl"
      >
        <motion.div variants={fadeUp}>
          <SectionHeading
            eyebrow="Contact"
            title="Say hello"
            description="Always open to interesting conversations, collaborations, and questions."
            align="center"
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-10 rounded-2xl border border-[color:var(--border)] bg-white/90 p-6 shadow-sm"
        >
          <ul className="divide-y divide-[color:var(--border)]">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    l.href.startsWith("http") ? "noreferrer noopener" : undefined
                  }
                  className="group flex items-center gap-4 py-4 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[color:var(--border)] bg-white text-neutral-700 transition-colors group-hover:border-[color:var(--accent)] group-hover:bg-[color:var(--accent)] group-hover:text-white">
                    <Icon kind={l.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-neutral-800 group-hover:text-[color:var(--foreground)]">
                      {l.label}
                    </div>
                    <div className="truncate text-sm text-neutral-600 group-hover:text-[color:var(--accent)]">
                      {l.value}
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-4 py-2 text-sm">
            <span
              aria-hidden="true"
              className="animate-pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]"
            />
            <span className="font-semibold">Current status:</span>
            <span className="text-neutral-600">{status}</span>
          </div>
        </motion.div>

        <motion.footer
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-2 text-xs text-neutral-500 sm:flex-row sm:justify-between"
        >
          <div>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </div>
          <a
            href={legalHref}
            className="underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
          >
            Legal notice
          </a>
        </motion.footer>
      </motion.div>
    </section>
  );
}
