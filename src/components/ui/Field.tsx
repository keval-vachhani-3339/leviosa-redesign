import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

const control =
  "block w-full min-h-12 rounded-control border bg-white px-3.5 text-base text-ink placeholder:text-muted/70 " +
  "transition-[border-color,box-shadow] duration-(--duration-fast) " +
  "hover:border-brand/60 focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/25 " +
  "aria-invalid:border-danger aria-invalid:focus:ring-danger/25";

type FieldShell = { id: string; label: string; hint?: string; error?: string; required?: boolean };

/** Label, hint and error wired to the control with aria-describedby. */
function Shell({ id, label, hint, error, children }: FieldShell & { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold text-[0.9375rem]">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-medium text-danger">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 fill-current">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v4.5h-1.5V4.5Zm0 6h1.5V12h-1.5v-1.5Z" />
          </svg>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
}

export function TextField({
  id,
  label,
  hint,
  error,
  className,
  ...rest
}: FieldShell & Omit<ComponentProps<"input">, "id">) {
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cx(control, error ? "border-danger" : "border-line", className)}
        {...rest}
      />
    </Shell>
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  options,
  placeholder,
  className,
  ...rest
}: FieldShell & { options: string[]; placeholder: string } & Omit<ComponentProps<"select">, "id">) {
  return (
    <Shell id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cx(control, "appearance-none bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10", error ? "border-danger" : "border-line", className)}
        style={{ backgroundImage: "var(--select-arrow)" }}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Shell>
  );
}

/** Checkbox styled as a selectable chip. Native input stays in the DOM for keyboard and screen readers. */
export function ChoiceChip({
  label,
  type = "checkbox",
  ...rest
}: { label: string; type?: "checkbox" | "radio" } & Omit<ComponentProps<"input">, "type">) {
  return (
    <label className="group relative inline-flex cursor-pointer">
      <input type={type} className="peer sr-only" {...rest} />
      <span
        className={
          "inline-flex min-h-11 items-center gap-2 rounded-pill border border-line bg-white px-4 text-[0.9375rem] font-medium " +
          "transition-colors duration-(--duration-fast) hover:border-brand " +
          "peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white " +
          "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
        }
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-none stroke-current stroke-2 opacity-40 group-has-checked:opacity-100">
          <path d="M3 8.5 6.5 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </span>
    </label>
  );
}

export function CheckboxField({
  id,
  label,
  error,
  ...rest
}: { id: string; label: string; error?: string } & Omit<ComponentProps<"input">, "id" | "type">) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[0.9375rem]">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand"
          {...rest}
        />
        <span>{label}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="pl-8 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
