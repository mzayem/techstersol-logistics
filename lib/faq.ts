import { formatFee, type Settings } from "./settings";

export type FaqGroup = "Getting started" | "How dispatch works" | "Pay & pricing" | "Dispatch Fit";
export type FaqPage = "home" | "dispatch-fit";

export type Faq = {
  id: string;
  group: FaqGroup;
  question: string;
  /** May contain {{fee}}; always render via resolveFeeText(). */
  answer: string;
  alsoShownOn: FaqPage[];
};

export const faqGroups: FaqGroup[] = ["Getting started", "How dispatch works", "Pay & pricing", "Dispatch Fit"];

export const faqs: Faq[] = [
  { id: "documents", group: "Getting started", question: "What documents do I need to get started?", alsoShownOn: ["home", "dispatch-fit"], answer: "You need active MC/DOT authority, a certificate of insurance, and a signed W-9. Brokers commonly require $1M auto liability and $100K cargo coverage. If you use a factoring company, we also need your Notice of Assignment. With these in hand, we can submit broker setup packets and request COIs for you." },
  { id: "new-mc", group: "Getting started", question: "Do you work with new MC authorities (under 90 days)?", alsoShownOn: ["home", "dispatch-fit"], answer: "Yes. Some brokers require 90 days of active authority. Many don’t. We focus on the brokers that work with new MC authorities, so you can start moving freight sooner. Expect a smaller pool of brokers at first. It grows as your authority ages and your record builds." },
  { id: "who", group: "Getting started", question: "Do you work with owner-operators and fleets?", alsoShownOn: [], answer: "Yes, both. We dispatch single-truck owner-operators and small and mid-size fleets. You need your own MC/DOT authority. We cover the lower 48 states. Fleets get dispatchers who learn each truck’s lanes and home time. Tell us your setup in Dispatch Fit and we’ll match you with the right dispatcher." },
  { id: "equipment", group: "Getting started", question: "What equipment do you dispatch?", alsoShownOn: [], answer: "We dispatch dry van, reefer, flatbed and step deck, power only, 26′ box truck (CDL and non-CDL), and hotshot. If you run more than one type, tell us. We can plan around each truck. If your equipment isn’t on the list, contact us and ask." },
  { id: "forced", group: "How dispatch works", question: "Do you ever practice forced dispatch?", alsoShownOn: ["home"], answer: "No. We never force a load on you. We present options, and you decide. Every rate confirmation needs your approval before we book anything. If a load doesn’t fit your lane, your home time or your numbers, you pass, and that’s the end of it. It’s your truck and your authority." },
  { id: "rates", group: "How dispatch works", question: "How do you negotiate rates?", alsoShownOn: [], answer: "We negotiate using lane trends, broker reputation and how urgent the freight is. We push for a fair rate, not just a fast yes. We can’t promise a specific rate or earnings, because the market moves. You see the rate and the terms before you approve anything." },
  { id: "paperwork", group: "How dispatch works", question: "Will you handle broker setup and paperwork?", alsoShownOn: [], answer: "Yes. We handle broker setup packets, COI requests, rate confirmations, invoicing and BOL processing. That takes the admin off your day so you can drive and rest. You still approve each load. You keep copies of everything that goes out under your name." },
  { id: "detention", group: "How dispatch works", question: "What about detention, layover and TONU?", alsoShownOn: [], answer: "We document detention, layover and TONU (truck order not used), and we pursue them from the broker. Keep your timestamps and tell us when something goes wrong. We build the paper trail and make the claim. We can’t promise every request is paid, but we don’t let it slide." },
  { id: "paid", group: "Pay & pricing", question: "How and when do I get paid for the freight I deliver?", alsoShownOn: ["home"], answer: "The broker or your factoring company pays you directly. We never touch your freight money. Timing depends on the broker’s payment terms, or on your factoring agreement if you factor. We handle invoicing and BOL submission so the clock starts as soon as the delivery is documented." },
  { id: "cost", group: "Pay & pricing", question: "What does dispatch cost?", alsoShownOn: ["home"], answer: "{{fee}} We explain it up front in a written dispatch agreement, before you commit to anything. No surprise charges. Read it, ask questions, and sign only when it makes sense for you." },
  { id: "after-fit", group: "Dispatch Fit", question: "What happens after I send my Dispatch Fit profile?", alsoShownOn: ["dispatch-fit"], answer: "Our team reviews your profile. A dispatcher then reaches out by your preferred contact method within one business day. You talk through equipment, lanes and home time. If it’s a fit, we send a written dispatch agreement. Nothing starts until you approve it." },
];

/**
 * Replaces {{fee}}. Shown mode: "Our fee is X of gross load value." Hidden
 * mode: neutral sentence. The token stands for one whole sentence.
 */
export function resolveFeeText(answer: string, settings: Settings): string {
  const replacement = formatFee(settings);
  return answer.replaceAll("{{fee}}", replacement);
}

export const resolveFaqs = (list: Faq[], settings: Settings) =>
  list.map((f) => ({ ...f, answer: resolveFeeText(f.answer, settings) }));

export const faqsFor = (page: FaqPage): Faq[] =>
  faqs.filter((f) => f.alsoShownOn.includes(page));

/** Home preview order from the copy doc. */
export const homeFaqs = ["documents", "new-mc", "forced", "paid", "cost"].map(
  (id) => faqs.find((f) => f.id === id)!,
);
