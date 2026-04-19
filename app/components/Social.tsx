"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";
import { fadeUp, slideFromLeft, slideFromRight, staggerContainer } from "./motion";

export type SocialBrand = {
  name: string;
  logo: string; // /public path
};

type Props = {
  handle: string;
  avatar: string;
  profileUrl: string;
  defaultFollowers: number;
  description: string;
  brands: SocialBrand[];
  fetchLive?: boolean;
};

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return `${n}`;
}

export default function Social({
  handle,
  avatar,
  profileUrl,
  defaultFollowers,
  description,
  brands,
  fetchLive = false,
}: Props) {
  const [followers, setFollowers] = useState<number>(defaultFollowers);

  useEffect(() => {
    if (!fetchLive) return;
    let cancelled = false;
    fetch("/api/instagram")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad status"))))
      .then((data: { followers?: number }) => {
        if (cancelled) return;
        if (typeof data.followers === "number" && data.followers > 0) {
          setFollowers(data.followers);
        }
      })
      .catch(() => {
        /* keep default */
      });
    return () => {
      cancelled = true;
    };
  }, [fetchLive]);

  // Duplicate the brand list so the marquee can seamlessly loop.
  const marqueeBrands = [...brands, ...brands];

  return (
    <section id="social" className="px-4 py-24 sm:py-32">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={fadeUp}>
          <SectionHeading
            eyebrow="Social"
            title="Where I hang out online"
            description="I share builds, notes, and the occasional chaos. Come say hi."
          />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <motion.div
            variants={slideFromLeft}
            className="rounded-2xl border border-[color:var(--border)] bg-white/90 p-6 shadow-sm"
          >
            <div className="flex flex-col items-center text-center">
              <div className="ring-glow rounded-full p-1">
                <div className="rounded-full border-2 border-[color:var(--accent)] p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatar}
                    alt={`${handle} profile picture`}
                    className="h-24 w-24 rounded-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-4 text-base font-semibold">{handle}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
                Instagram
              </p>
              <div className="mt-4 rounded-full border border-[color:var(--border)] bg-white px-4 py-1.5 text-sm">
                <span className="font-semibold text-[color:var(--accent)]">
                  {formatCount(followers)}
                </span>{" "}
                <span className="text-neutral-600">followers</span>
              </div>
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[color:var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
              >
                Visit profile
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={slideFromRight}
            className="md:col-span-2 flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-[color:var(--border)] bg-white/90 p-6 shadow-sm">
              <p className="text-base leading-7 text-neutral-700">
                {description}
              </p>
            </div>

            {brands.length > 0 ? (
              <div className="group rounded-2xl border border-[color:var(--border)] bg-white/90 p-6 shadow-sm">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  Brands & partners
                </p>
                <div className="fade-edges overflow-hidden">
                  <div className="animate-marquee flex w-max items-center gap-12">
                    {marqueeBrands.map((b, i) => (
                      <div
                        key={`${b.name}-${i}`}
                        className="flex h-12 w-28 shrink-0 items-center justify-center"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={b.logo}
                          alt={b.name}
                          className="max-h-10 w-auto grayscale opacity-60 transition duration-300 hover:opacity-100 hover:grayscale-0"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
