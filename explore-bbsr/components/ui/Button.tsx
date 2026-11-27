
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  disabled = false,
  type = "button",
  ...props
}: ButtonProps) {

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      "bg-primary text-white hover:bg-primary-dark",

    secondary:
      "bg-primary-light text-primary-dark hover:bg-orange-100",

    outline:
      "border border-primary bg-transparent text-primary hover:bg-primary-light",
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: "px-3 py-2 text-sm",

    md: "px-5 py-2.5 text-sm",

    lg: "px-7 py-3.5 text-base",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${widthStyle}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
