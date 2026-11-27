
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

export default function Card({
  children,
  padding = "md",
  hover = false,
  className = "",
  ...props
}: CardProps) {
  const paddingStyles = {
    none: "p-0",
    sm: "p-3",
    md: "p-5",
    lg: "p-7",
  };

  return (
    <div
      className={`
        overflow-hidden rounded-2xl border border-border
        bg-white shadow-sm
        ${paddingStyles[padding]}
        ${hover ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
