"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type BaseFieldProps = {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  className?: string;
  hint?: string;
};

const fieldBase =
  "w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-sm text-white placeholder:text-white/50 transition-colors duration-300 focus:border-lime focus:outline-none focus-visible:outline-none disabled:opacity-50";

export function TextField({
  label,
  name,
  error,
  required,
  className,
  hint,
  type = "text",
  value,
  onChange,
  onBlur,
  autoComplete,
  placeholder,
  inputMode,
}: BaseFieldProps & {
  type?: "text" | "email" | "tel";
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: "text" | "email" | "tel";
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ash">
        {label}
        {required ? <span className="ml-1 text-lime">*</span> : <span className="ml-1 text-white/50">(optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(fieldBase, error && "border-red-400/70")}
      />
      {hint && !error ? <p className="text-[0.6rem] text-white/50">{hint}</p> : null}
      {error ? (
        <p id={errorId} role="alert" className="text-[0.65rem] text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  error,
  required,
  className,
  value,
  onChange,
  onBlur,
  placeholder,
  maxLength,
}: BaseFieldProps & {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  maxLength?: number;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ash">
          {label}
          {required ? <span className="ml-1 text-lime">*</span> : null}
        </label>
        {maxLength ? (
          <span className="text-[0.55rem] tabular-nums text-white/50">
            {value.length}/{maxLength}
          </span>
        ) : null}
      </div>
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        rows={4}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(fieldBase, "resize-none leading-relaxed", error && "border-red-400/70")}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-[0.65rem] text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  name,
  error,
  required,
  className,
  value,
  onChange,
  options,
  placeholder = "Select one",
}: BaseFieldProps & {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ash">
        {label}
        {required ? <span className="ml-1 text-lime">*</span> : null}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            fieldBase,
            "appearance-none pr-8",
            !value && "text-white/55",
            error && "border-red-400/70",
          )}
        >
          <option value="" disabled className="bg-charcoal text-white/50">
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="bg-charcoal text-white">
              {option}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-lime"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-[0.65rem] text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
