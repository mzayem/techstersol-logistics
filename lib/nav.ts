export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Dispatch Fit", href: "/dispatch-fit" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavLink = { label: "Find your fit", href: "/dispatch-fit" };

export const mobileNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Find your dispatch fit", href: "/dispatch-fit" },
];

export const footerCompany: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "All services", href: "/services" },
  { label: "Dispatch Fit", href: "/dispatch-fit" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy-policy" },
];
// Footer "Services" column is built from lib/equipment.ts.
