import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  const alignCls = align === "center" ? "text-center items-center" : "";
  return (
    <div className={`flex flex-col ${alignCls}`}>
      {eyebrow ? (
        <span className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <div className="mt-3 h-[3px] w-12 rounded-full bg-[color:var(--accent)]" />
      {description ? (
        <p className="mt-4 max-w-2xl text-base text-neutral-600">
          {description}
        </p>
      ) : null}
    </div>
  );
}
