
import Link from "next/link";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  linkText?: string;
  linkHref?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  linkText,
  linkHref,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`
        flex flex-col gap-3
        ${centered ? "items-center text-center" : "items-start text-left"}
        sm:flex-row sm:justify-between sm:items-end
      `}
    >
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 text-sm leading-6 text-body sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {linkText && linkHref && (
        <Link
          href={linkHref}
          className="
            shrink-0 rounded-sm text-sm font-semibold
            text-primary transition-colors hover:text-primary-dark
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-primary focus-visible:ring-offset-2
          "
        >
          {linkText} →
        </Link>
      )}
    </div>
  );
}
