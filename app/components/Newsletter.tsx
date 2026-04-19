"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "./motion";

type Props = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function Newsletter({
  title,
  description,
  ctaLabel,
  ctaHref,
}: Props) {
  return (
    <section id="newsletter" className="px-4 py-24 sm:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <motion.span
          variants={fadeUp}
          className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]"
        >
          Newsletter
        </motion.span>
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-xl text-base text-neutral-600"
        >
          {description}
        </motion.p>
        <motion.a
          variants={fadeUp}
          href={ctaHref}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-emerald-600"
        >
          {ctaLabel}
        </motion.a>
      </motion.div>
    </section>
  );
}
