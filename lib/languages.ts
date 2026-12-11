/**
 * Languages spoken by the dispatch desk. Native speaker to proofread greetings
 * before launch (see TODO_CONTENT.md).
 */
export type Language = {
  code: "en" | "pa" | "hi";
  name: string; // English name
  native: string; // endonym
  greeting: string; // "Hello, how can we help?"
  dir: "ltr" | "rtl";
  fontVar: string; // CSS font family var, declared in layout
};

export const languages: Language[] = [
  { code: "en", name: "English", native: "English", greeting: "Hello, how can we help?", dir: "ltr", fontVar: "var(--font-sans)" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਅਸੀਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹਾਂ?", dir: "ltr", fontVar: "var(--font-gurmukhi)" },
  { code: "hi", name: "Hindi / Urdu", native: "हिन्दी · اردو", greeting: "नमस्ते, हम आपकी कैसे मदद कर सकते हैं?", dir: "ltr", fontVar: "var(--font-devanagari)" },
];

export const languagesLine = languages.map((l) => l.name).join(" · ");
