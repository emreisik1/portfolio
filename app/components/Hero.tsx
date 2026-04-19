"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { fadeSlideUp, staggerContainer } from "./motion";

type Phrase = {
  prefix: string; // "I'm " or "I like "
  highlight: string; // the cycling word
};

type SocialIcon = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

const ICON_CLASS =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] bg-white/80 text-neutral-700 shadow-sm backdrop-blur transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.75h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-4v-5.6c0-1.34-.02-3.07-1.87-3.07-1.88 0-2.17 1.46-2.17 2.97V21h-4V9Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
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

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export type HeroProps = {
  name: string;
  tagline: string;
  phrases: Phrase[];
  primaryCta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  socials: {
    instagram?: string;
    linkedin?: string;
    github?: string;
    email?: string;
  };
};

export default function Hero({
  name,
  tagline,
  phrases,
  primaryCta,
  secondaryCta,
  socials,
}: HeroProps) {
  const fullPhrases = useMemo<Phrase[]>(
    () => [{ prefix: "I'm ", highlight: name }, ...phrases],
    [name, phrases],
  );

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = fullPhrases[phraseIdx].highlight;
    const typingSpeed = deleting ? 40 : 75;
    const pauseAtFull = 1500;
    const pauseAtEmpty = 250;

    if (!deleting && display === current) {
      const t = setTimeout(() => setDeleting(true), pauseAtFull);
      return () => clearTimeout(t);
    }
    if (deleting && display === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % fullPhrases.length);
      }, pauseAtEmpty);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      if (deleting) {
        setDisplay((d) => d.slice(0, -1));
      } else {
        setDisplay(current.slice(0, display.length + 1));
      }
    }, typingSpeed);
    return () => clearTimeout(t);
  }, [display, deleting, phraseIdx, fullPhrases]);

  const socialItems: SocialIcon[] = [];
  if (socials.instagram) {
    socialItems.push({
      label: "Instagram",
      href: socials.instagram,
      icon: <InstagramIcon />,
    });
  }
  if (socials.linkedin) {
    socialItems.push({
      label: "LinkedIn",
      href: socials.linkedin,
      icon: <LinkedInIcon />,
    });
  }
  if (socials.github) {
    socialItems.push({
      label: "GitHub",
      href: socials.github,
      icon: <GitHubIcon />,
    });
  }
  if (socials.email) {
    socialItems.push({
      label: "Email",
      href: `mailto:${socials.email}`,
      icon: <MailIcon />,
    });
  }

  const prefix = fullPhrases[phraseIdx].prefix;

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center justify-center px-4 pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.h1
          variants={fadeSlideUp}
          className="text-4xl font-semibold tracking-tight text-[color:var(--foreground)] sm:text-5xl md:text-6xl"
        >
          <span>Hi, </span>
          <span>{prefix}</span>
          <span className="text-[color:var(--accent)]">{display}</span>
          <span
            aria-hidden="true"
            className="cursor-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-1 bg-[color:var(--accent)] align-middle"
          />
        </motion.h1>

        <motion.p
          variants={fadeSlideUp}
          className="mt-6 max-w-xl text-base text-neutral-600 sm:text-lg"
        >
          {tagline}
        </motion.p>

        <motion.div
          variants={fadeSlideUp}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-emerald-600 sm:text-base"
          >
            {primaryCta.label}
          </a>
          <a
            href={secondaryCta.href}
            className="inline-flex items-center justify-center rounded-full border border-[color:var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[color:var(--foreground)] shadow-sm transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] sm:text-base"
          >
            {secondaryCta.label}
          </a>
        </motion.div>

        {socialItems.length > 0 && (
          <motion.ul
            variants={fadeSlideUp}
            className="mt-10 flex items-center gap-3"
          >
            {socialItems.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    s.href.startsWith("http") ? "noreferrer noopener" : undefined
                  }
                  className={ICON_CLASS}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </motion.div>
    </section>
  );
}
