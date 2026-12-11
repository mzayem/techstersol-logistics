import { useId } from "react";

/** Generic driver avatar: shaded head, trucker cap and hi-vis jacket. No personal data. */
export function DriverAvatar({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <defs>
        <radialGradient id={`${id}s`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#FFDDBB" />
          <stop offset="1" stopColor="#D79C70" />
        </radialGradient>
        <linearGradient id={`${id}j`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC24D" />
          <stop offset="1" stopColor="#E8860C" />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24406a" />
          <stop offset="1" stopColor="#14263f" />
        </linearGradient>
        <clipPath id={`${id}k`}><circle cx="32" cy="32" r="32" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}k)`}>
        <rect width="64" height="64" fill="#0F1B2D" />
        <circle cx="32" cy="30" r="26" fill="#1B3558" opacity=".55" />
        {/* jacket */}
        <path d="M6 64c1-13 10-20 26-20s25 7 26 20z" fill={`url(#${id}j)`} />
        <path d="M24 46l8 10 8-10" fill="none" stroke="#B8650A" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="9" y="56" width="46" height="2.6" fill="#F4F2EE" opacity=".85" />
        {/* neck + head */}
        <path d="M27 40h10v7a5 5 0 0 1-10 0z" fill="#C58B63" />
        <ellipse cx="32" cy="28" rx="11" ry="12.5" fill={`url(#${id}s)`} />
        <ellipse cx="21.2" cy="29" rx="1.8" ry="3" fill="#D79C70" />
        <ellipse cx="42.8" cy="29" rx="1.8" ry="3" fill="#C58B63" />
        {/* face */}
        <circle cx="27.6" cy="29" r="1.3" fill="#2a1c12" />
        <circle cx="36.4" cy="29" r="1.3" fill="#2a1c12" />
        <path d="M28 35c2.4 2 5.6 2 8 0" fill="none" stroke="#9c5f3c" strokeWidth="1.3" strokeLinecap="round" />
        {/* trucker cap */}
        <path d="M20.5 24c0-8 5-12.5 11.5-12.5S43.5 16 43.5 24z" fill={`url(#${id}c)`} />
        <path d="M18 24.5h19c4 0 8 .4 9 2.2-6-1.4-17-1.4-28-1z" fill="#0b1626" />
        <rect x="29" y="15.5" width="6" height="4" rx="1" fill="#F5A524" />
      </g>
    </svg>
  );
}
