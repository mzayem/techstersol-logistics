import { z } from "zod";
import { contactEquipmentOptions, contactMethodOptions, SMS_CONSENT_VERSION } from "./contact";
import { regionOptions } from "@/lib/regions";

/**
 * Dispatch Fit: shared client/server schemas, one per step plus the full
 * profile. Fields, options and messages follow the requirements step table.
 */

export const CONSENT_VERSION = SMS_CONSENT_VERSION;

export const equipmentOptions = contactEquipmentOptions;
/** Spec line shown under each equipment card (step 1). */
export const equipmentSpecs: Record<(typeof equipmentOptions)[number], string> = {
  "Dry Van": "53′ enclosed dry van",
  Reefer: "53′ temperature-controlled reefer",
  "Flatbed & Step Deck": "48′/53′ flatbed & step deck",
  "Power Only": "Tractor only (bobtail)",
  "Box Truck": "26′ straight truck, CDL or non-CDL",
  Hotshot: "Class 3–5 dually + 40′ gooseneck",
};

export const operationOptions = ["Owner-operator", "Fleet"] as const;
export const operationNotes: Record<(typeof operationOptions)[number], string> = {
  "Owner-operator": "One truck, your own authority",
  Fleet: "Two or more trucks under your authority",
};
export const truckCountOptions = ["2–5", "6–15", "16+"] as const;
export const authorityOptions = [
  "Active MC, 90+ days",
  "New MC, under 90 days",
  "Authority in progress",
] as const;
export const deadheadOptions = [
  "Up to 50 mi",
  "Up to 100 mi",
  "Up to 150 mi",
  "Up to 250 mi",
  "Flexible",
] as const;
export const runTypeOptions = ["Local", "Regional", "Over the road"] as const;
export const homeTimeOptions = [
  "Home daily",
  "Home on weekends",
  "Out about a week",
  "Out 2+ weeks",
  "Flexible",
] as const;
export const preferenceOptions = [
  "Prefer drop & hook",
  "No-touch freight only",
  "Team drivers",
  "Open to weekend runs",
  "TWIC / port access",
  "Hazmat endorsed",
] as const;
export const bestTimeOptions = ["Morning", "Afternoon", "Evening", "Anytime"] as const;
export const fitContactMethodOptions = contactMethodOptions;

/** 48 contiguous states (no Alaska, Hawaii or DC). */
export const usStates = [
  ["AL", "Alabama"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"],
  ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["FL", "Florida"],
  ["GA", "Georgia"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"],
  ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"],
  ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"],
  ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"],
  ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"],
  ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"],
  ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"],
  ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"],
  ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"],
  ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
] as const;

const stateCodes = usStates.map((s) => s[0]) as unknown as [string, ...string[]];
export function stateName(code: string): string {
  return usStates.find((s) => s[0] === code)?.[1] ?? "";
}

const usPhone = /^(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;
const opt = <T extends readonly [string, ...string[]]>(values: T) =>
  z.union([z.enum(values), z.literal("")]).optional();
const optText = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`).optional();

const step1Shape = {
  equipment: z
    .array(z.enum(equipmentOptions))
    .min(1, "Pick at least one equipment type to continue."),
};
const step2Shape = {
  operation: z.enum(operationOptions, { error: "Choose owner-operator or fleet to continue." }),
  truckCount: opt(truckCountOptions),
  authorityStatus: opt(authorityOptions),
};
const step3Shape = {
  homeState: z.enum(stateCodes, { error: "Select your home state." }),
  homeCity: optText(80),
  deadhead: z.enum(deadheadOptions, { error: "Choose how far you will deadhead." }),
};
const step4Shape = {
  regions: z
    .array(z.string().refine((v) => regionOptions.includes(v)))
    .min(1, "Pick at least one region to continue."),
  runTypes: z.array(z.enum(runTypeOptions)).optional(),
  specificLanes: optText(300),
};
const step5Shape = {
  homeTime: z.enum(homeTimeOptions, { error: "Choose your home time to continue." }),
  preferences: z.array(z.enum(preferenceOptions)).optional(),
  notes: optText(1000),
};
const step6Shape = {
  name: z.string().trim().min(1, "Enter your name.").max(120),
  company: optText(120),
  phone: z.string().trim().regex(usPhone, "Enter a valid US phone number, like (555) 123-4567."),
  email: z
    .string()
    .trim()
    .max(200)
    .email("Enter a valid email address, like name@example.com."),
  mcOrUsdot: optText(40),
  contactMethod: z.enum(fitContactMethodOptions, { error: "Choose how you want us to reach you." }),
  bestTime: opt(bestTimeOptions),
};

const fleetRule = (v: { operation?: string; truckCount?: string }, ctx: z.RefinementCtx) => {
  if (v.operation === "Fleet" && !v.truckCount) {
    ctx.addIssue({ code: "custom", path: ["truckCount"], message: "Tell us how many trucks you run." });
  }
};

/** Step schemas, index 0 = step 1. Step 7 (review) is consent, checked in the full schema. */
export const fitStepSchemas = [
  z.object(step1Shape),
  z.object(step2Shape).superRefine(fleetRule),
  z.object(step3Shape),
  z.object(step4Shape),
  z.object(step5Shape),
  z.object(step6Shape),
] as const;

/** Field names validated on each step (index 0 = step 1; step 7 = consent). */
export const fitStepFields: readonly (readonly string[])[] = [
  Object.keys(step1Shape),
  Object.keys(step2Shape),
  Object.keys(step3Shape),
  Object.keys(step4Shape),
  Object.keys(step5Shape),
  Object.keys(step6Shape),
  ["consent"],
];

export const fitConsentError = "Check the box to let us contact you, then send your profile.";

export const dispatchFitSchema = z
  .object({
    ...step1Shape,
    ...step2Shape,
    ...step3Shape,
    ...step4Shape,
    ...step5Shape,
    ...step6Shape,
    consent: z.literal(true, { error: fitConsentError }),
    /** Honeypot (field named "website"): must stay empty. */
    website: z.string().max(0).optional(),
  })
  .superRefine(fleetRule);

export type DispatchFitInput = z.infer<typeof dispatchFitSchema>;

/** Form state: single-choice fields can be "" before the visitor answers. */
export type FitFormValues = {
  equipment: (typeof equipmentOptions)[number][];
  operation: (typeof operationOptions)[number] | "";
  truckCount: (typeof truckCountOptions)[number] | "";
  authorityStatus: (typeof authorityOptions)[number] | "";
  homeState: string;
  homeCity: string;
  deadhead: (typeof deadheadOptions)[number] | "";
  regions: string[];
  runTypes: (typeof runTypeOptions)[number][];
  specificLanes: string;
  homeTime: (typeof homeTimeOptions)[number] | "";
  preferences: (typeof preferenceOptions)[number][];
  notes: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  mcOrUsdot: string;
  contactMethod: (typeof fitContactMethodOptions)[number] | "";
  bestTime: (typeof bestTimeOptions)[number] | "";
  consent: boolean;
  website: string;
};

export const fitDefaults: FitFormValues = {
  equipment: [],
  operation: "",
  truckCount: "",
  authorityStatus: "",
  homeState: "",
  homeCity: "",
  deadhead: "",
  regions: [],
  runTypes: [],
  specificLanes: "",
  homeTime: "",
  preferences: [],
  notes: "",
  name: "",
  company: "",
  phone: "",
  email: "",
  mcOrUsdot: "",
  contactMethod: "",
  bestTime: "",
  consent: false,
  website: "",
};

/** Payload sent to the server action: profile plus where it came from. */
export const fitSubmissionSchema = z.object({
  profile: dispatchFitSchema,
  sourceUrl: z.string().max(500).optional(),
  utm: z.string().max(500).optional(),
});
export type FitSubmission = z.infer<typeof fitSubmissionSchema>;
