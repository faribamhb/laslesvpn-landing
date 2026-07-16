import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  size?: "md" | "xl";
  as?: "h1" | "h2";
  className?: string;
  titleClassName?: string;
  alignClassName?: string;
};

const titleSizeClasses: Record<NonNullable<SectionHeadingProps["size"]>, string> = {
  md: "text-3xl sm:text-4xl",
  xl: "text-4xl sm:text-5xl lg:text-6xl",
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  size = "md",
  as: HeadingTag = "h2",
  className = "",
  titleClassName,
  alignClassName,
}: SectionHeadingProps) {
  const alignClasses =
    alignClassName ??
    (align === "center" ? "items-center text-center" : "items-start text-left");

  return (
    <div className={`flex flex-col gap-3 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wide text-primary">
          {eyebrow}
        </span>
      )}
      <HeadingTag
        className={`${titleClassName ?? "max-w-2xl"} font-extrabold leading-tight text-ink ${titleSizeClasses[size]}`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="max-w-xl text-base leading-relaxed text-body">
          {subtitle}
        </p>
      )}
    </div>
  );
}
