"use client";

import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const fieldBase =
  "w-full rounded-xl border bg-white/90 px-4 py-3 text-[0.95rem] text-petri-950 placeholder:text-slate-cool/60 transition-all duration-200 outline-none";
const fieldOk =
  "border-mist focus:border-petri-500 focus:ring-4 focus:ring-petri-500/15";
const fieldBad =
  "border-danger/70 bg-danger/[0.04] focus:border-danger focus:ring-4 focus:ring-danger/15";

export function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-baseline gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-petri-800"
    >
      {children}
      {optional && (
        <span className="font-mono text-[0.62rem] font-normal normal-case tracking-normal text-slate-cool">
          optional
        </span>
      )}
    </label>
  );
}

export function ErrorText({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[0.78rem] font-medium text-danger"
    >
      <span aria-hidden className="mt-[0.15rem]">
        ▲
      </span>
      {msg}
    </p>
  );
}

export function TextField({
  id,
  label,
  error,
  optional,
  hint,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${fieldBase} ${error ? fieldBad : fieldOk}`}
        {...rest}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.75rem] text-slate-cool">
          {hint}
        </p>
      )}
      <ErrorText id={`${id}-error`} msg={error} />
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  optional,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
} & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <textarea
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldBase} min-h-[8.5rem] resize-y ${error ? fieldBad : fieldOk}`}
        {...rest}
      />
      <ErrorText id={`${id}-error`} msg={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  error,
  options,
  placeholder,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  options: readonly string[];
  placeholder?: string;
} & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <select
          id={id}
          name={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldBase} appearance-none pr-10 ${error ? fieldBad : fieldOk}`}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-petri-600"
        >
          ▾
        </span>
      </div>
      <ErrorText id={`${id}-error`} msg={error} />
    </div>
  );
}

export function ConsentField({
  id,
  label,
  error,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  error?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-start gap-3 text-[0.85rem] leading-relaxed text-slate-cool"
      >
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-md border border-mist bg-white transition-all checked:border-petri-600 checked:bg-petri-600 checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23c8f531%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22M5 12.5l4.5 4.5L19 7%22/></svg>')] checked:bg-[length:14px_14px] checked:bg-center checked:bg-no-repeat"
        />
        <span>{label}</span>
      </label>
      <ErrorText id={`${id}-error`} msg={error} />
    </div>
  );
}

export function FileField({
  id,
  label,
  error,
  fileName,
  onFile,
  accept = ".pdf,.doc,.docx",
  hint = "PDF, DOC or DOCX · max 5MB",
}: {
  id: string;
  label: string;
  error?: string;
  fileName?: string;
  onFile: (file: File | null) => void;
  accept?: string;
  hint?: string;
}) {
  return (
    <div>
      <Label htmlFor={id} optional>
        {label}
      </Label>
      <label
        htmlFor={id}
        className={[
          "flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-3.5 transition-colors",
          error
            ? "border-danger/70 bg-danger/[0.04]"
            : "border-petri-300 bg-petri-50/60 hover:border-petri-500 hover:bg-petri-50",
        ].join(" ")}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-petri-900 text-lime-acid">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4.5 w-4.5"
            aria-hidden
          >
            <path d="M12 16.5V4.8M7.8 9 12 4.8 16.2 9" />
            <path d="M4.5 15.5v3a1.8 1.8 0 0 0 1.8 1.8h11.4a1.8 1.8 0 0 0 1.8-1.8v-3" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.9rem] font-semibold text-petri-900">
            {fileName ?? "Attach your CV"}
          </span>
          <span className="block font-mono text-[0.68rem] text-slate-cool">
            {hint}
          </span>
        </span>
        {fileName && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onFile(null);
            }}
            className="rounded-full border border-mist px-3 py-1 text-[0.7rem] font-semibold text-slate-cool hover:border-danger hover:text-danger"
          >
            Remove
          </button>
        )}
        <input
          id={id}
          name={id}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
        />
      </label>
      <ErrorText id={`${id}-error`} msg={error} />
    </div>
  );
}