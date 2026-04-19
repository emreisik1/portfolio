"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { slideFromLeft, slideFromRight, staggerContainer } from "./motion";

export type TimelineEntry = {
  year: string;
  title: string;
  organization?: string;
  description?: string;
  tags?: string[];
};

export type TimelineTab = {
  id: string;
  label: string;
  entries: TimelineEntry[];
};

type Props = {
  tabs: TimelineTab[];
};

export default function About({ tabs }: Props) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section id="about" className="px-4 py-24 sm:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={slideFromLeft}>
          <SectionHeading
            eyebrow="About"
            title="A few chapters of my story"
            description="Work, learning, and the things I'm building in between. Switch tabs to explore."
          />
        </motion.div>

        <motion.div
          variants={slideFromLeft}
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="About me categories"
        >
          {tabs.map((t) => {
            const isActive = t.id === active?.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(t.id)}
                className={
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors " +
                  (isActive
                    ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)]"
                    : "border-[color:var(--border)] bg-white/70 text-neutral-600 hover:border-[color:var(--accent)] hover:text-[color:var(--foreground)]")
                }
              >
                {t.label}
              </button>
            );
          })}
        </motion.div>

        <div className="relative mt-12">
          {/* Timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-0 h-full w-px bg-[color:var(--border)] md:left-1/2 md:-translate-x-1/2"
          />

          <motion.ul
            key={active?.id}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative space-y-8 md:space-y-0 md:-space-y-8"
          >
            {(active?.entries ?? []).map((entry, i) => {
              const isRight = i % 2 === 1;
              return (
                <motion.li
                  key={`${entry.year}-${entry.title}-${i}`}
                  variants={isRight ? slideFromRight : slideFromLeft}
                  className="relative md:grid md:grid-cols-2 md:gap-8"
                >
                  {/* Mobile dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-3 h-3 w-3 rounded-full border-2 border-white bg-[color:var(--accent)] shadow md:hidden"
                  />
                  {/* Desktop center dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-3 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-[color:var(--accent)] shadow md:block"
                  />

                  <div
                    className={
                      "pl-10 md:pl-0 " +
                      (isRight ? "md:col-start-2 md:pl-8" : "md:col-start-1 md:pr-8")
                    }
                  >
                    <article className="group rounded-2xl border border-[color:var(--border)] bg-white/90 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[color:var(--accent)] hover:shadow-md">
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]">
                        {entry.year}
                      </div>
                      <h3 className="mt-1 text-lg font-semibold">
                        {entry.title}
                      </h3>
                      {entry.organization ? (
                        <p className="text-sm text-neutral-600">
                          {entry.organization}
                        </p>
                      ) : null}
                      {entry.description ? (
                        <p className="mt-2 text-sm leading-7 text-neutral-700">
                          {entry.description}
                        </p>
                      ) : null}
                      {entry.tags && entry.tags.length > 0 ? (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {entry.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-[color:var(--border)] bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
