"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useForm, useWatch, type FieldPath, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  authorityOptions,
  bestTimeOptions,
  deadheadOptions,
  dispatchFitSchema,
  equipmentOptions,
  equipmentSpecs,
  fitContactMethodOptions,
  fitDefaults,
  fitStepFields,
  fitStepSchemas,
  homeTimeOptions,
  operationNotes,
  operationOptions,
  preferenceOptions,
  runTypeOptions,
  truckCountOptions,
  usStates,
  type FitFormValues,
} from "@/lib/schemas/dispatch-fit";
import { regionOptions } from "@/lib/regions";
import { submitDispatchFit } from "@/app/actions/dispatch-fit";
import { Button } from "@/components/ui";
import { TruckArt, TruckArtStyles } from "./TruckArt";
import { equipment as equipmentList } from "@/lib/equipment";
import { ProfileCard, DispatchTicket, summaryRows, EMPTY } from "./ProfileCard";
import { fitSteps } from "./steps";

const KEY = "dispatch-fit:v1";
const TOTAL = 7;

const field = "fit-field";
const labelCls = "block text-sm font-semibold text-paper";
const legendCls = "text-sm font-semibold text-paper";

function reviewRows(v: FitFormValues) {
  const rows = summaryRows(v).filter((r) => r.key !== "homeTime");
  const prefs = [v.homeTime, ...(v.preferences ?? [])].filter(Boolean).join(", ") || EMPTY;
  const at = rows.findIndex((r) => r.key === "contact");
  rows.splice(at, 0, { key: "prefs", label: "Preferences", value: prefs, step: 5 });
  return rows;
}

type Contact = { phone: string; phoneHref: string; email: string };
type Status = "editing" | "sending" | "success" | "error";

function Err({ id, msg }: { id: string; msg?: string }) {
  return (
    <p id={id} role="alert" className="mt-1 min-h-5 text-sm text-[#ffb4a8]">
      {msg ?? ""}
    </p>
  );
}

/** Card-style checkbox/radio. The real input stays focusable (sr-only). */
function Choice({
  type, value, title, note, reg,
}: {
  type: "checkbox" | "radio";
  value: string;
  title: string;
  note?: string;
  reg: React.InputHTMLAttributes<HTMLInputElement> & { ref?: React.Ref<HTMLInputElement> };
}) {
  return (
    <label className="relative flex cursor-pointer items-start gap-3 border border-paper/20 bg-white/[0.03] px-3.5 py-4 has-[:checked]:border-amber has-[:checked]:bg-amber/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber motion-safe:transition-colors motion-safe:duration-200">
      <input type={type} value={value} className="peer sr-only" {...reg} />
      <span
        aria-hidden
        className={`mt-0.5 grid size-5 shrink-0 place-items-center border border-paper/40 text-xs leading-none text-ink peer-checked:border-amber peer-checked:bg-amber peer-checked:before:content-['✓'] ${type === "radio" ? "rounded-full" : ""}`}
      />
      <span>
        <span className="block font-semibold text-paper">{title}</span>
        {note && <span className="mt-0.5 block text-sm text-mute">{note}</span>}
      </span>
    </label>
  );
}

function EquipmentCard({
  value, spec, reg, checked,
}: {
  value: string;
  checked: boolean;
  spec: string;
  reg: React.InputHTMLAttributes<HTMLInputElement> & { ref?: React.Ref<HTMLInputElement> };
}) {
  const slug = equipmentList.find((x) => x.name === value)?.slug;
  return (
    <label className="fit-eq">
      <input type="checkbox" value={value} className="sr-only" {...reg} />
      <span aria-hidden className="fit-eq-badge">✓</span>
      <span aria-hidden className="fit-eq-art" style={{ aspectRatio: "auto" }}>
        {slug && <TruckArt slug={slug} checked={checked} />}
      </span>
      <span className="block font-display text-lg uppercase leading-tight text-paper">{value}</span>
      <span className="block text-xs leading-snug text-mute">{spec}</span>
    </label>
  );
}

export function DispatchFitForm({
  preselect,
  contact,
}: {
  /** Equipment option name to tick on first load (from ?equipment=). */
  preselect?: string;
  contact: Contact;
}) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("editing");
  const [serverMsg, setServerMsg] = useState<string>("");
  const hydrated = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [touched, setTouched] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const {
    register, handleSubmit, control, reset, getValues, setValue, setError, clearErrors, setFocus,
    formState: { errors },
  } = useForm<FitFormValues>({
    resolver: zodResolver(dispatchFitSchema) as unknown as Resolver<FitFormValues>,
    defaultValues: fitDefaults,
    mode: "onChange",
  });
  const values = useWatch({ control }) as FitFormValues;
  const operation = values.operation;

  // Restore answers (sessionStorage) and apply the ?equipment= preselect.
  useEffect(() => {
    try {
      const s = sessionStorage.getItem(KEY);
      if (s) {
        const d = JSON.parse(s) as { values?: Partial<FitFormValues>; step?: number };
        reset({ ...fitDefaults, ...d.values, consent: false, website: "" });
        // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring client-only sessionStorage after hydration
        if (d.step && d.step >= 1 && d.step < TOTAL) setStep(d.step);
      }
    } catch {
      /* storage unavailable: start fresh */
    }
    if (preselect) {
      const cur = getValues("equipment");
      if (!cur.includes(preselect as FitFormValues["equipment"][number])) {
        setValue("equipment", [...cur, preselect as FitFormValues["equipment"][number]]);
      }
    }
    hydrated.current = true;
  }, [preselect, reset, getValues, setValue]);

  // Persist answers.
  useEffect(() => {
    if (!hydrated.current || status === "success") return;
    try {
      const { consent: _c, website: _w, ...rest } = values;
      void _c;
      void _w;
      sessionStorage.setItem(KEY, JSON.stringify({ values: rest, step }));
    } catch {
      /* ignore */
    }
  }, [values, step, status]);

  // Move focus to the step heading after the visitor navigates.
  useEffect(() => {
    if (touched) headingRef.current?.focus();
  }, [step, status, touched]);

  function track(n: number) {
    try {
      window.dispatchEvent(new CustomEvent("dispatch-fit:step", { detail: { step: n } }));
      const w = window as unknown as {
        gtag?: (...a: unknown[]) => void;
        plausible?: (e: string, o?: unknown) => void;
      };
      w.gtag?.("event", "dispatch_fit_step", { step: n });
      w.plausible?.("Dispatch Fit Step", { props: { step: n } });
    } catch {
      /* analytics must never break the form */
    }
  }

  function validateStep(n: number): boolean {
    if (n > 6) return true;
    const names = fitStepFields[n - 1] as FieldPath<FitFormValues>[];
    clearErrors(names);
    const res = fitStepSchemas[n - 1].safeParse(getValues());
    if (res.success) return true;
    const seen = new Set<string>();
    for (const i of res.error.issues) {
      const k = String(i.path[0]);
      if (seen.has(k)) continue;
      seen.add(k);
      setError(k as FieldPath<FitFormValues>, { type: "validate", message: i.message });
    }
    const first = names.find((x) => seen.has(x));
    if (first && (first === "homeState" || first === "name" || first === "phone" || first === "email" || first === "homeCity" || first === "specificLanes")) {
      setFocus(first);
    }
    return false;
  }

  // Phones: bring the top of the form back into view when the step changes.
  useEffect(() => {
    if (!hydrated.current) return;
    const el = formRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  function goTo(n: number) {
    setTouched(true);
    setStep(n);
    track(n);
  }
  function next() {
    if (validateStep(step)) goTo(Math.min(TOTAL, step + 1));
  }

  function onInvalid(errs: Record<string, unknown>) {
    const idx = fitStepFields.findIndex((names) => names.some((n) => n in errs));
    if (idx >= 0) goTo(idx + 1);
  }

  async function onValid(v: FitFormValues) {
    setStatus("sending");
    setTouched(true);
    try {
      const utm = [...new URLSearchParams(window.location.search)]
        .filter(([k]) => k.startsWith("utm_"))
        .map(([k, val]) => `${k}=${val}`)
        .join("&");
      const res = await submitDispatchFit({
        profile: { ...v, truckCount: v.operation === "Fleet" ? v.truckCount : "", consent: true },
        sourceUrl: window.location.pathname + window.location.search,
        utm,
      });
      if (res.ok) {
        try {
          sessionStorage.removeItem(KEY);
        } catch {
          /* ignore */
        }
        setStatus("success");
        track(8);
        return;
      }
      if (res.errors) {
        for (const [k, m] of Object.entries(res.errors)) setError(k as FieldPath<FitFormValues>, { type: "server", message: m });
        const idx = fitStepFields.findIndex((names) => names.some((n) => n in res.errors!));
        if (idx >= 0) {
          setStatus("editing");
          setStep(idx + 1);
          return;
        }
      }
      setServerMsg(res.message ?? "");
      setStatus("error");
    } catch {
      setServerMsg("");
      setStatus("error");
    }
  }

  const stepName = fitSteps[step - 1].name;
  const e = (name: keyof FitFormValues) => (errors[name]?.message as string | undefined) ?? "";

  /* ---------------------------- end screens ---------------------------- */
  if (status === "success") {
    return (
      <div className="fit-panel grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12" role="status">
        <div>
        <p className="font-mono text-sm uppercase tracking-wider text-amber">Dispatch Fit · sent</p>
        <h2 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-4xl uppercase outline-none sm:text-5xl">
          Profile received.
        </h2>
        <p className="mt-4 max-w-xl text-mute">
          Our team reviews every profile. A dispatcher will reach out by your preferred method within one business day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/services">See how dispatch works</Button>
          <Button href="/" variant="ghost">Back to home</Button>
        </div>
        </div>
        <DispatchTicket values={values} rows={summaryRows(values)} headerRight="Sent" />
      </div>
    );
  }
  if (status === "error") {
    return (
      <div className="fit-panel p-6 sm:p-10" role="alert">
        <p className="font-mono text-sm uppercase tracking-wider text-amber">Dispatch Fit · not sent</p>
        <h2 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-4xl uppercase outline-none sm:text-5xl">
          We couldn’t send your profile.
        </h2>
        <p className="mt-4 max-w-xl text-mute">
          Something went wrong on our end. Your answers are still on this page. Try again, or reach us directly at {contact.phone} or {contact.email}.
          {serverMsg && serverMsg !== "Something went wrong on our end." ? ` ${serverMsg}` : ""}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={() => setStatus("editing")}>Try again</Button>
          <Button href={contact.phoneHref} variant="ghost">Call {contact.phone}</Button>
          <Button href={`mailto:${contact.email}`} variant="ghost">Email us</Button>
        </div>
      </div>
    );
  }

  /* -------------------------------- form -------------------------------- */
  const sending = status === "sending";
  return (
    <div className="fit-panel grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:p-10">
      <form ref={formRef} noValidate className="min-w-0 scroll-mt-24" onSubmit={handleSubmit(onValid, onInvalid)} aria-label="Dispatch Fit form">
        <div className="mb-8">
          <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wider">
            <span className="text-amber">0{step} / 07 · {stepName}</span>
            <span className="hidden shrink-0 text-mute sm:inline">About 2 minutes</span>
          </div>
          <div
            role="progressbar"
            aria-label="Dispatch Fit progress"
            aria-valuemin={1}
            aria-valuemax={TOTAL}
            aria-valuenow={step}
            className="mt-3 h-1 bg-paper/15"
          >
            <div className="h-full bg-amber motion-safe:transition-[width] motion-safe:duration-500" style={{ width: `${(step / TOTAL) * 100}%` }} />
          </div>
        </div>

        {step === 1 && (
          <fieldset aria-describedby="s1-err">
            <legend className="sr-only">Equipment</legend>
            <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">What do you run?</h2>
            <p className="mt-2 text-mute">Pick every type you run or want to run. Choose at least one.</p>
            <TruckArtStyles />
            <div className="mt-6 grid grid-cols-2 gap-3">
              {equipmentOptions.map((o) => (
                <EquipmentCard key={o} value={o} spec={equipmentSpecs[o]} reg={register("equipment")} checked={(values.equipment ?? []).includes(o)} />
              ))}
            </div>
            <Err id="s1-err" msg={e("equipment")} />
          </fieldset>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">How is your operation set up?</h2>
              <p className="mt-2 text-mute">This tells us whether we are dispatching one truck or a fleet.</p>
            </div>
            <fieldset aria-describedby="operation-err">
              <legend className="sr-only">Operation</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {operationOptions.map((o) => (
                  <Choice key={o} type="radio" value={o} title={o} note={operationNotes[o]} reg={register("operation")} />
                ))}
              </div>
              <Err id="operation-err" msg={e("operation")} />
            </fieldset>
            {operation === "Fleet" && (
              <fieldset aria-describedby="truckCount-err">
                <legend className={legendCls}>How many trucks?</legend>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {truckCountOptions.map((o) => (
                    <Choice key={o} type="radio" value={o} title={o} reg={register("truckCount")} />
                  ))}
                </div>
                <Err id="truckCount-err" msg={e("truckCount")} />
              </fieldset>
            )}
            <fieldset>
              <legend className={legendCls}>Authority status <span className="font-normal text-mute">(optional)</span></legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {authorityOptions.map((o) => (
                  <Choice key={o} type="radio" value={o} title={o.split(", ")[0]} note={o.split(", ")[1]} reg={register("authorityStatus")} />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">Where is your truck based?</h2>
              <p className="mt-2 text-mute">Your home base sets where we look for pickups.</p>
            </div>
            <div className="grid gap-x-6 sm:grid-cols-2">
              <div>
                <label htmlFor="f-state" className={labelCls}>State</label>
                <select id="f-state" autoComplete="address-level1" className={field} aria-invalid={!!errors.homeState} aria-describedby="f-state-err" {...register("homeState")}>
                  <option value="">Select your state</option>
                  {usStates.map(([c, n]) => (<option key={c} value={c}>{n}</option>))}
                </select>
                <Err id="f-state-err" msg={e("homeState")} />
              </div>
              <div>
                <label htmlFor="f-city" className={labelCls}>City <span className="font-normal text-mute">(optional)</span></label>
                <input id="f-city" autoComplete="address-level2" className={field} {...register("homeCity")} />
              </div>
            </div>
            <fieldset aria-describedby="deadhead-err">
              <legend className={legendCls}>How far will you deadhead to a pickup?</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {deadheadOptions.map((o) => (
                  <Choice key={o} type="radio" value={o} title={o} reg={register("deadhead")} />
                ))}
              </div>
              <Err id="deadhead-err" msg={e("deadhead")} />
            </fieldset>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">Where do you want to run?</h2>
              <p className="mt-2 text-mute">Pick your regions. The lane map builds as you choose.</p>
            </div>
            <fieldset aria-describedby="regions-err">
              <legend className="sr-only">Regions</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {regionOptions.map((o) => (
                  <Choice key={o} type="checkbox" value={o} title={o} reg={register("regions")} />
                ))}
              </div>
              <Err id="regions-err" msg={e("regions")} />
            </fieldset>
            <fieldset>
              <legend className={legendCls}>Type of runs <span className="font-normal text-mute">(optional)</span></legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {runTypeOptions.map((o) => (
                  <Choice key={o} type="checkbox" value={o} title={o} reg={register("runTypes")} />
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="f-lanes" className={labelCls}>Specific lanes <span className="font-normal text-mute">(optional)</span></label>
              <input id="f-lanes" placeholder="e.g. Dallas, TX to Atlanta, GA and back" className={field} {...register("specificLanes")} />
              <Err id="f-lanes-err" msg={e("specificLanes")} />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">What does a good week look like?</h2>
              <p className="mt-2 text-mute">Home time and preferences help us skip loads that don’t fit.</p>
            </div>
            <fieldset aria-describedby="homeTime-err">
              <legend className={legendCls}>Home time</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {homeTimeOptions.map((o) => (
                  <Choice key={o} type="radio" value={o} title={o} reg={register("homeTime")} />
                ))}
              </div>
              <Err id="homeTime-err" msg={e("homeTime")} />
            </fieldset>
            <fieldset>
              <legend className={legendCls}>Dispatch preferences <span className="font-normal text-mute">(optional)</span></legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {preferenceOptions.map((o) => (
                  <Choice key={o} type="checkbox" value={o} title={o} reg={register("preferences")} />
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="f-notes" className={labelCls}>Anything else your dispatcher should know? <span className="font-normal text-mute">(optional)</span></label>
              <textarea id="f-notes" rows={4} placeholder="e.g. No NYC deliveries. Need to be home Thursday nights. Reefer pre-cool is fine." className={field} {...register("notes")} />
              <Err id="f-notes-err" msg={e("notes")} />
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-2">
            <div className="mb-4">
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">How do we reach you?</h2>
              <p className="mt-2 text-mute">A dispatcher will use this to follow up. We don’t share it for marketing.</p>
            </div>
            <div className="grid gap-x-6 sm:grid-cols-2">
              <div>
                <label htmlFor="f-name" className={labelCls}>Your name</label>
                <input id="f-name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="f-name-err" {...register("name")} />
                <Err id="f-name-err" msg={e("name")} />
              </div>
              <div>
                <label htmlFor="f-company" className={labelCls}>Company <span className="font-normal text-mute">(optional)</span></label>
                <input id="f-company" autoComplete="organization" className={field} {...register("company")} />
                <Err id="f-company-err" />
              </div>
              <div>
                <label htmlFor="f-phone" className={labelCls}>Phone</label>
                <input id="f-phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby="f-phone-err" {...register("phone")} />
                <Err id="f-phone-err" msg={e("phone")} />
              </div>
              <div>
                <label htmlFor="f-email" className={labelCls}>Email</label>
                <input id="f-email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="f-email-err" {...register("email")} />
                <Err id="f-email-err" msg={e("email")} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="f-mc" className={labelCls}>MC or USDOT number <span className="font-normal text-mute">(optional)</span></label>
                <input id="f-mc" placeholder="e.g. MC-123456" className={field} {...register("mcOrUsdot")} />
                <Err id="f-mc-err" />
              </div>
            </div>
            <fieldset aria-describedby="contactMethod-err">
              <legend className={legendCls}>Preferred contact method</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {fitContactMethodOptions.map((o) => (
                  <Choice key={o} type="radio" value={o} title={o} reg={register("contactMethod")} />
                ))}
              </div>
              <Err id="contactMethod-err" msg={e("contactMethod")} />
            </fieldset>
            <fieldset>
              <legend className={legendCls}>Best time to reach you <span className="font-normal text-mute">(optional)</span></legend>
              <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3">
                {bestTimeOptions.map((o) => (
                  <Choice key={o} type="radio" value={o} title={o} reg={register("bestTime")} />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 7 && (
          <div>
            <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl uppercase leading-none outline-none sm:text-5xl">Check your profile</h2>
            <p className="mt-2 text-mute">Make sure everything looks right. You can edit any step before you send.</p>
            <dl className="mt-6">
              {reviewRows(values).map((r) => (
                  <div key={r.key} className="flex items-start justify-between gap-4 border-t border-line py-3">
                    <div className="min-w-0">
                      <dt className="font-mono text-xs uppercase tracking-wider text-mute">{r.label}</dt>
                      <dd className="mt-1 break-words text-paper">{r.value}</dd>
                    </div>
                    <button type="button" onClick={() => goTo(r.step)} className="shrink-0 text-sm text-amber underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber">
                      Edit<span className="sr-only"> {r.label}</span>
                    </button>
                  </div>
              ))}
            </dl>
            <div className="mt-6 border-t border-line pt-6">
              <label className="flex items-start gap-3 text-sm text-paper">
                <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[#F5A524]" aria-describedby="consent-err" aria-invalid={!!errors.consent} {...register("consent")} />
                <span>
                  I agree that Techstersol Logistics may contact me by phone, text and email about dispatch services. Message and data rates may apply. I can opt out at any time. See our{" "}
                  <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
                </span>
              </label>
              <Err id="consent-err" msg={e("consent")} />
            </div>
          </div>
        )}

        {/* Honeypot: hidden from people and assistive tech. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="f-website">Website</label>
          <input id="f-website" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="fit-actions">
          {step > 1 ? (
            <Button variant="ghost" onClick={() => goTo(step - 1)} disabled={sending}>← Back</Button>
          ) : (
            <span />
          )}
          {step < TOTAL ? (
            <Button onClick={next}>Continue →</Button>
          ) : (
            <Button type="submit" disabled={sending} aria-busy={sending}>
              {sending ? "Sending…" : "Send my profile"}
            </Button>
          )}
        </div>
      </form>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <ProfileCard values={values} step={step} />
      </div>
    </div>
  );
}
