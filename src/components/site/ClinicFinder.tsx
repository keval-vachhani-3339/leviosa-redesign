"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { clinicSlug } from "@/lib/clinicSlug";
import { buttonClasses } from "@/components/ui/Button";
import { TextField } from "@/components/ui/Field";

/** Staff type their clinic name and get a link to clinicname.leviosa.is. No server call. */
export function ClinicFinder({ dict }: { dict: Dict }) {
  const [name, setName] = useState("");
  const slug = clinicSlug(name);
  const url = slug ? `https://${slug}.leviosa.is` : "";

  return (
    <div className="flex flex-col gap-4">
      <TextField
        id="clinic-name"
        label={dict.login.clinicLabel}
        hint={dict.login.clinicHint}
        value={name}
        autoComplete="organization"
        onChange={(e) => setName(e.target.value)}
      />
      <div aria-live="polite" className="rounded-control bg-paper px-4 py-3 ring-1 ring-line">
        <p className="text-sm text-muted">{dict.login.yourAddress}</p>
        <p className="mt-0.5 font-semibold break-all text-ink">
          {slug ? (
            <>
              <span className="text-brand">{slug}</span>.leviosa.is
            </>
          ) : (
            <span className="font-normal text-muted">{dict.login.clinicEmpty}</span>
          )}
        </p>
      </div>
      {url ? (
        <a href={url} className={buttonClasses("primary", "lg", "self-start")}>
          {dict.login.openLogin}
        </a>
      ) : (
        <button type="button" disabled className={buttonClasses("primary", "lg", "self-start")}>
          {dict.login.openLogin}
        </button>
      )}
    </div>
  );
}
