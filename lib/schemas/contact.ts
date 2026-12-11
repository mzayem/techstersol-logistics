import { z } from "zod";

/** Shared client/server schema for the contact form. */
export const contactEquipmentOptions = [
  "Dry Van",
  "Reefer",
  "Flatbed & Step Deck",
  "Power Only",
  "Box Truck",
  "Hotshot",
] as const;

export const contactMethodOptions = ["Phone call", "Text message", "Email"] as const;

export const SMS_CONSENT_VERSION = "2026-1-draft";

const usPhone = /^(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

export const contactSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    company: z.string().trim().optional(),
    email: z.string().trim().email("Enter a valid email address, like name@example.com."),
    phone: z
      .string()
      .trim()
      .regex(usPhone, "Enter a valid US phone number, like (555) 123-4567."),
    equipment: z.union([z.enum(contactEquipmentOptions), z.literal("")]).optional(),
    mcOrUsdot: z.string().trim().optional(),
    contactMethod: z.union([z.enum(contactMethodOptions), z.literal("")]).optional(),
    message: z.string().trim().min(1, "Tell us how we can help."),
    smsConsent: z.boolean().optional(),
    /** Honeypot: must stay empty. Field name "website". */
    website: z.string().max(0).optional(),
  })
  .superRefine((v, ctx) => {
    if (v.contactMethod === "Text message" && !v.smsConsent) {
      ctx.addIssue({
        code: "custom",
        path: ["smsConsent"],
        message: "Check the box to let us text you, or choose another contact method.",
      });
    }
  });

export type ContactInput = z.infer<typeof contactSchema>;
