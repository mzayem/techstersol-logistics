/**
 * Languages spoken by the dispatch desk. Native speaker to proofread greetings
 * before launch (see TODO_CONTENT.md).
 */
export type Language = {
  code: "en" | "pa" | "hi" | "ur";
  name: string; // English name
  native: string; // endonym
  greeting: string; // "Hello, how can we help?"
  dir: "ltr" | "rtl";
  fontVar: string; // CSS font family var, declared in layout
};

export const languages: Language[] = [
  { code: "en", name: "English", native: "English", greeting: "Hello, how can we help?", dir: "ltr", fontVar: "var(--font-sans)" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਅਸੀਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹਾਂ?", dir: "ltr", fontVar: "var(--font-gurmukhi)" },
  { code: "hi", name: "Hindi", native: "हिन्दी", greeting: "नमस्ते, हम आपकी कैसे मदद कर सकते हैं?", dir: "ltr", fontVar: "var(--font-devanagari)" },
  { code: "ur", name: "Urdu", native: "اردو", greeting: "السلام علیکم، ہم آپ کی کیسے مدد کر سکتے ہیں؟", dir: "rtl", fontVar: "var(--font-nastaliq)" },
];

export const languagesLine = languages.map((l) => l.name).join(" · ");
