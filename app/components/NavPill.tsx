"use client";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#social", label: "Social" },
  { href: "#newsletter", label: "Newsletter" },
  { href: "#contact", label: "Contact" },
];

export default function NavPill() {
  return (
    <nav
      aria-label="Primary"
      className="pointer-events-auto fixed right-4 top-4 z-40 hidden sm:block"
    >
      <ul
        className="flex items-center gap-1 rounded-full border border-[color:var(--border)] bg-white/70 px-1.5 py-1.5 shadow-sm backdrop-blur-md"
      >
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-[color:var(--accent-soft)] hover:text-[color:var(--foreground)]"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
