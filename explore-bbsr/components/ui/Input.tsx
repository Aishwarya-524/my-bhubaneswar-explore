
"use client";

import { useId } from "react";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export default function Input({
  label,
  error,
  fullWidth = true,
  className = "",
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id || props.name || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={fullWidth ? "w-full" : "w-auto"}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-heading"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        className={`
          w-full rounded-lg border bg-white px-4 py-3
          text-sm text-heading placeholder:text-muted
          outline-none transition-all duration-200
          focus:border-primary focus:ring-2 focus:ring-primary/20
          disabled:cursor-not-allowed disabled:bg-gray-100
          ${error ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-border"}
          ${className}
        `}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
