import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Notice — Emre Işık",
  description: "Legal notice and contact information for this website.",
};

export default function LegalPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 sm:py-32">
      <a
        href="/"
        className="text-sm text-neutral-600 underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
      >
        ← Back to home
      </a>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Legal Notice
      </h1>
      <div className="mt-3 h-[3px] w-12 rounded-full bg-[color:var(--accent)]" />

      <section className="mt-8 space-y-4 text-base leading-8 text-neutral-700">
        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
          Information per applicable law
        </h2>
        <p>
          This is a personal website. The content is provided for informational
          purposes and reflects the personal views of its author.
        </p>
        <p>
          <strong>Operator:</strong> Emre Işık
          <br />
          <strong>Contact:</strong>{" "}
          <a
            href="mailto:emreisik54321@gmail.com"
            className="text-[color:var(--accent)] underline-offset-4 hover:underline"
          >
            emreisik54321@gmail.com
          </a>
        </p>

        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
          Disclaimer
        </h2>
        <p>
          The content on this site is provided &quot;as is,&quot; without
          warranty of any kind. External links point to third-party resources
          that the site operator does not control and for whose content no
          liability is assumed.
        </p>

        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
          Copyright
        </h2>
        <p>
          All original text, code, and imagery on this site are © Emre Işık
          unless otherwise noted. Please reach out if you&apos;d like to reuse
          any of it.
        </p>
      </section>
    </main>
  );
}
