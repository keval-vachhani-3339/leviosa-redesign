"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Dict, Locale } from "@/lib/i18n";
import { fill } from "@/lib/i18n";
import { emptyDemo, stepFields, submitDemoRequest, validateStep, type DemoErrors, type DemoValues } from "@/lib/demoRequest";
import { Alert } from "@/components/ui/Alert";
import { Button, buttonClasses } from "@/components/ui/Button";
import { CheckboxField, ChoiceChip, SelectField, TextField } from "@/components/ui/Field";
import { Stepper } from "@/components/ui/Stepper";

type Status = "editing" | "submitting" | "error" | "success";

// Field id for each value, so the first invalid field can receive focus.
const fieldId = (key: keyof DemoValues) => `demo-${key}`;

/**
 * Three-step Request a demo flow.
 * - Validates per step on "Continue", not on every keystroke (less noise), then live once a field has an error.
 * - Moves focus to the step heading on step change, and to the first invalid field on error.
 * - Keeps every answer when going back, and after a failed submit.
 */
export function DemoFlow({ dict, lang }: { dict: Dict; lang: Locale }) {
  const t = dict.demo;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<DemoValues>(emptyDemo);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [status, setStatus] = useState<Status>("editing");
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Move focus to the new heading only when the step or outcome actually changes (not on first load).
  const shown = useRef(`${step}-${status}`);
  useEffect(() => {
    const key = `${step}-${status}`;
    if (key === shown.current || status === "submitting" || status === "error") return;
    shown.current = key;
    headingRef.current?.focus();
  }, [step, status]);

  function set<K extends keyof DemoValues>(key: K, value: DemoValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    // Once a field has shown an error, re-check it as the person fixes it.
    if (errors[key]) setErrors({ ...errors, [key]: validateStep(step, next, t.errors)[key] });
  }

  function toggleInterest(item: string) {
    const has = values.interests.includes(item);
    set("interests", has ? values.interests.filter((i) => i !== item) : [...values.interests, item]);
  }

  function check(): boolean {
    const found = validateStep(step, values, t.errors);
    setErrors(found);
    const first = stepFields[step].find((k) => found[k]);
    if (first) {
      document.getElementById(first === "interests" ? "demo-interests-0" : fieldId(first))?.focus();
      return false;
    }
    return true;
  }

  async function send() {
    setStatus("submitting");
    try {
      await submitDemoRequest(values);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting" || !check()) return;
    if (step < 2) setStep(step + 1);
    else void send();
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  if (status === "success") {
    return (
      <div className="anim-fade rounded-card bg-white p-6 ring-1 ring-line sm:p-10">
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-mint text-ink">
          <svg viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-[2.5]">
            <path d="M5 12.5 10 17.5 19 7" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="anim-draw" />
          </svg>
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="display mt-6 text-3xl text-brand focus:outline-none">
          {t.successTitle}
        </h2>
        <p className="mt-2 text-lg" role="status">
          {fill(t.successBody, { email: values.email })}
        </p>
        <h3 className="mt-8 font-semibold">{t.summaryTitle}</h3>
        <dl className="mt-3 grid gap-x-6 gap-y-2 text-[0.9375rem] sm:grid-cols-[auto_1fr]">
          <dt className="text-muted">{t.clinicName}</dt>
          <dd>{values.clinicName}</dd>
          <dt className="text-muted">{t.clinicType}</dt>
          <dd>{values.clinicType}</dd>
          <dt className="text-muted">{t.interestsLabel}</dt>
          <dd>{values.interests.join(", ")}</dd>
          <dt className="text-muted">{t.timingLabel}</dt>
          <dd>{values.timing}</dd>
        </dl>
        <Link href={`/${lang}`} className={buttonClasses("secondary", "lg", "mt-8")}>
          {t.again}
        </Link>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={submitting} className="rounded-card bg-white p-6 ring-1 ring-line sm:p-10">
      <Stepper steps={t.steps} current={step} label={t.title} />

      <div className="mt-8">
        <p className="text-sm font-medium text-muted">{fill(t.stepOf, { current: step + 1, total: t.steps.length })}</p>
        <h2 ref={headingRef} tabIndex={-1} className="display mt-1 text-3xl text-ink focus:outline-none">
          {t.steps[step]}
        </h2>
      </div>

      {errorCount > 0 ? (
        <Alert tone="danger" title={fill(t.errors.summary, { count: errorCount })} className="mt-6" />
      ) : null}

      {status === "error" ? (
        <Alert tone="danger" title={t.failTitle} className="mt-6">
          <p>{t.failBody}</p>
        </Alert>
      ) : null}

      {/* key={step} re-mounts the fields so the step change animates */}
      <fieldset key={step} disabled={submitting} className="anim-fade mt-8 grid gap-6">
        <legend className="sr-only">{t.steps[step]}</legend>

        {step === 0 ? (
          <>
            <TextField id={fieldId("clinicName")} label={t.clinicName} required autoComplete="organization" value={values.clinicName} error={errors.clinicName} onChange={(e) => set("clinicName", e.target.value)} />
            <div className="grid gap-6 sm:grid-cols-2">
              <SelectField id={fieldId("clinicType")} label={t.clinicType} required placeholder={t.choose} options={t.clinicTypes} value={values.clinicType} error={errors.clinicType} onChange={(e) => set("clinicType", e.target.value)} />
              <TextField id={fieldId("practitioners")} label={t.practitioners} required type="number" inputMode="numeric" min={1} max={500} value={values.practitioners} error={errors.practitioners} onChange={(e) => set("practitioners", e.target.value)} />
            </div>
            <TextField id={fieldId("currentSystem")} label={t.currentSystem} hint={t.currentSystemHint} value={values.currentSystem} onChange={(e) => set("currentSystem", e.target.value)} />
          </>
        ) : null}

        {step === 1 ? (
          <>
            <fieldset aria-describedby={errors.interests ? "demo-interests-error" : undefined}>
              <legend className="mb-3 font-semibold text-[0.9375rem]">{t.interestsLabel}</legend>
              <div className="flex flex-wrap gap-2">
                {t.interests.map((item, i) => (
                  <ChoiceChip key={item} id={`demo-interests-${i}`} label={item} checked={values.interests.includes(item)} onChange={() => toggleInterest(item)} />
                ))}
              </div>
              {errors.interests ? (
                <p id="demo-interests-error" className="mt-2 text-sm font-medium text-danger">
                  {errors.interests}
                </p>
              ) : null}
            </fieldset>
            <SelectField id={fieldId("timing")} label={t.timingLabel} required placeholder={t.choose} options={t.timings} value={values.timing} error={errors.timing} onChange={(e) => set("timing", e.target.value)} />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField id={fieldId("name")} label={t.name} required autoComplete="name" value={values.name} error={errors.name} onChange={(e) => set("name", e.target.value)} />
              <SelectField id={fieldId("role")} label={t.role} required placeholder={t.choose} options={t.roles} value={values.role} error={errors.role} onChange={(e) => set("role", e.target.value)} />
              <TextField id={fieldId("email")} label={t.email} required type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(e) => set("email", e.target.value)} />
              <TextField id={fieldId("phone")} label={t.phone} type="tel" autoComplete="tel" value={values.phone} error={errors.phone} onChange={(e) => set("phone", e.target.value)} />
            </div>
            <CheckboxField id={fieldId("consent")} label={t.consent} checked={values.consent} error={errors.consent} onChange={(e) => set("consent", e.target.checked)} />
            <p className="text-sm text-muted">{t.testHint}</p>
          </>
        ) : null}
      </fieldset>

      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <Button type="button" variant="ghost" size="lg" disabled={submitting} onClick={() => { setErrors({}); setStep(step - 1); }}>
            {t.back}
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? (
            <>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 animate-spin fill-none stroke-current stroke-[2.5]">
                <circle cx="12" cy="12" r="9" opacity="0.25" />
                <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
              </svg>
              {t.sending}
            </>
          ) : step < 2 ? (
            t.next
          ) : status === "error" ? (
            t.retry
          ) : (
            t.submit
          )}
        </Button>
      </div>
      <p aria-live="polite" className="sr-only">
        {submitting ? t.sending : ""}
      </p>
    </form>
  );
}
