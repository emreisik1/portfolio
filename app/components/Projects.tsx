"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { fadeUp, slideFromLeft, slideFromRight, staggerContainer } from "./motion";

export type Project = {
  title: string;
  description: string;
  image: string; // path under /public
  tags: string[];
  github?: string;
  demo?: string;
};

type Props = {
  projects: Project[];
};

function GitHubGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.38 6.84 9.74.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.12-1.49-1.12-1.49-.91-.64.07-.62.07-.62 1.01.07 1.54 1.06 1.54 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.04A9.34 9.34 0 0 1 12 6.83c.85.01 1.71.12 2.5.34 1.9-1.31 2.74-1.04 2.74-1.04.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.74 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

export default function Projects({ projects }: Props) {
  return (
    <section id="projects" className="px-4 py-24 sm:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={fadeUp}>
          <SectionHeading
            eyebrow="Projects"
            title="Things I've shipped"
            description="A selection of open-source and personal projects. Source is linked where available."
          />
        </motion.div>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.li
              key={p.title}
              variants={i % 2 === 0 ? slideFromLeft : slideFromRight}
              className="group overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white/90 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:shadow-md"
            >
              <div className="aspect-[16/9] overflow-hidden bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={`${p.title} cover`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-7 text-neutral-700">
                  {p.description}
                </p>
                {p.tags.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[color:var(--border)] bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-4 flex items-center gap-3">
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                    >
                      <GitHubGlyph />
                      GitHub
                    </a>
                  ) : null}
                  {p.demo ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
                    >
                      Live demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
