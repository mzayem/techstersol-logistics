"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  contactEquipmentOptions,
  contactMethodOptions,
  type ContactInput,
} from "@/lib/schemas/contact";
import { Button } from "@/components/ui";
import { submitContact } from "@/app/actions/contact";

const field =
  "mt-2 block min-h-12 w-full border border-ink/30 bg-white px-4 py-3 text-ink placeholder:text-ink-mute focus-visible:outline-2 focus-visible:outline-offset-2";
const labelCls = "block text-sm font-semibold text-ink";

function Err({ id, msg }: { id: string; msg?: string }) {
  return (
    <p id={id} role="alert" className="mt-1 min-h-5 text-sm text-red-700">
      {msg ?? ""}
    </p>
  );
}

/**
 * yet" dev state. Phase 5 wires the server action using the same schema.
 */
export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { equipment: "", contactMethod: "", smsConsent: false, website: "" },
  });
  const method = useWatch({ control, name: "contactMethod" });

  async function onValid(v: ContactInput) {
    setState("sending");
    try {
      const res = await submitContact(v);
      if (res.ok) {
        reset();
        setState("sent");
        return;
      }
      if (res.errors) {
        for (const [k, m] of Object.entries(res.errors)) setError(k as keyof ContactInput, { type: "server", message: m });
        setState("idle");
        return;
      }
      setState("error");
    } catch {
      setState("error");
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onValid)}
      aria-labelledby="contact-form-heading"
      className="space-y-2"
    >
      <h2 id="contact-form-heading" className="mb-4 font-display text-3xl uppercase sm:text-4xl">
        Send us a message
      </h2>

      <div className="grid gap-x-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Your name</label>
          <input id="cf-name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="cf-name-err" {...register("name")} />
          <Err id="cf-name-err" msg={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="cf-company" className={labelCls}>Company (optional)</label>
          <input id="cf-company" autoComplete="organization" className={field} {...register("company")} />
          <Err id="cf-company-err" />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>Email</label>
          <input id="cf-email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="cf-email-err" {...register("email")} />
          <Err id="cf-email-err" msg={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={labelCls}>Phone</label>
          <input id="cf-phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby="cf-phone-err" {...register("phone")} />
          <Err id="cf-phone-err" msg={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="cf-equipment" className={labelCls}>Equipment (optional)</label>
          <select id="cf-equipment" className={field} {...register("equipment")}>
            <option value="">Select equipment</option>
            {contactEquipmentOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
          </select>
          <Err id="cf-equipment-err" />
        </div>
        <div>
          <label htmlFor="cf-mc" className={labelCls}>MC or USDOT (optional)</label>
          <input id="cf-mc" placeholder="e.g. MC-123456" className={field} {...register("mcOrUsdot")} />
          <Err id="cf-mc-err" />
        </div>
      </div>

      <div>
        <label htmlFor="cf-method" className={labelCls}>Preferred contact method (optional)</label>
        <select id="cf-method" className={field} {...register("contactMethod")}>
          <option value="">No preference</option>
          {contactMethodOptions.map((o) => (<option key={o} value={o}>{o}</option>))}
        </select>
        <Err id="cf-method-err" />
      </div>

      <div>
        <label htmlFor="cf-message" className={labelCls}>How can we help?</label>
        <textarea
          id="cf-message"
          rows={5}
          placeholder="e.g. I run a dry van out of Ohio and want to know how your fee works."
          className={field}
          aria-invalid={!!errors.message}
          aria-describedby="cf-message-err"
          {...register("message")}
        />
        <Err id="cf-message-err" msg={errors.message?.message} />
      </div>

      {method === "Text message" && (
        <div>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[#8a5200]" aria-describedby="cf-consent-err" {...register("smsConsent")} />
            <span>
              I agree that Techstersol Logistics may contact me by phone, text and email about dispatch services. Message and data rates may apply. I can opt out at any time. See our{" "}
              <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
            </span>
          </label>
          <Err id="cf-consent-err" msg={errors.smsConsent?.message} />
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={state === "sending"} aria-busy={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</Button>
      </div>
      <p className="text-sm text-ink-mute">
        We use your details only to reply to you. See our{" "}
        <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
      </p>

      {state === "sent" && (
        <div role="status" className="mt-4 border border-ink/30 bg-amber/15 p-4 text-sm text-ink">
          Message sent. Our team replies within one business day.
        </div>
      )}
      {state === "error" && (
        <div role="alert" className="mt-4 border border-red-700/50 bg-red-50 p-4 text-sm text-red-800">
          We couldn’t send your message. Your answers are still on this page. Try again, or email us directly.
        </div>
      )}
    </form>
  );
}
