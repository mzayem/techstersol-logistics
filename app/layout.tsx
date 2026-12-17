import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  Inter,
  IBM_Plex_Mono,
  Noto_Sans_Gurmukhi,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { FitScroll } from "@/components/home/FitScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { getSettings } from "@/lib/settings";

const display = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});
// Phase 2: used for the language greetings. Declared now, not preloaded.
const gurmukhi = Noto_Sans_Gurmukhi({ variable: "--font-noto-gurmukhi", subsets: ["gurmukhi"], display: "swap", preload: false });
const nastaliq = Noto_Nastaliq_Urdu({ variable: "--font-noto-nastaliq", subsets: ["arabic"], display: "swap", preload: false });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(s.siteUrl),
    title: {
      default: `Truck Dispatch Service for Owner-Operators | ${s.companyName}`,
      template: `%s | ${s.companyName}`,
    },
    description:
      "Dedicated truck dispatch for owner-operators and small fleets. No forced dispatch, rate negotiation and paperwork handled. Lower 48. Find your fit.",
    openGraph: { siteName: s.companyName, type: "website", locale: "en_US" },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: true, email: true, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F14" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [display, sans, mono, gurmukhi, nastaliq]
    .map((f) => f.variable)
    .join(" ");
  return (
    <html lang="en" className={`${fonts} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <Preloader />
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            <FitScroll />
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
