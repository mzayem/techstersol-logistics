import { useId } from "react";
import { GEOMETRY, type GeoNode, type Role } from "./geometry.generated";

export type LogoVariant = "full" | "mark" | "stacked";
export type LogoTone = "color" | "color-ondark" | "white" | "dark";

export interface LogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  className?: string;
  title?: string;
}

const FILLS: Record<LogoTone, Record<Role, string>> = {
  color: { m: "url(#GID)", d: "#1B3558", w: "#0F1B2D", a: "#1B3558" },
  "color-ondark": { m: "url(#GID)", d: "#E8EAED", w: "#E8EAED", a: "#E8EAED" },
  white: { m: "#FFFFFF", d: "#FFFFFF", w: "#FFFFFF", a: "#FFFFFF" },
  dark: { m: "#11161D", d: "#11161D", w: "#11161D", a: "#11161D" },
};

function renderNode(n: GeoNode, fill: (r: Role) => string, key: number) {
  switch (n.t) {
    case "rect":
      return <rect key={key} x={n.x} y={n.y} width={n.w} height={n.h} fill={fill(n.role)} />;
    case "circle":
      return <circle key={key} cx={n.cx} cy={n.cy} r={n.r} fill={fill(n.role)} />;
    case "path":
      return <path key={key} d={n.d} fill={fill(n.role)} fillRule={n.eo ? "evenodd" : undefined} />;
    case "stroke":
      return (
        <path
          key={key}
          d={n.d}
          fill="none"
          stroke={fill(n.role)}
          strokeWidth={n.sw}
          strokeLinejoin="miter"
          strokeMiterlimit={4}
        />
      );
    case "group":
      return (
        <g key={key} transform={n.tf}>
          {n.nodes.map((c, i) => renderNode(c, fill, i))}
        </g>
      );
  }
}

export function Logo({
  variant = "full",
  tone = "color",
  className,
  title = "Techstersol Logistics",
}: LogoProps) {
  const geo = GEOMETRY[variant];
  const gid = `tsl-grad-${useId().replace(/:/g, "")}`;
  const fill = (r: Role) => FILLS[tone][r].replace("GID", gid);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={geo.viewBox}
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      {(tone === "color" || tone === "color-ondark") && (
        <defs>
          <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="36" y1="14" x2="136" y2="76">
            <stop offset="0" stopColor="#FFC24D" />
            <stop offset="0.55" stopColor="#F5A524" />
            <stop offset="1" stopColor="#E8860C" />
          </linearGradient>
        </defs>
      )}
      {geo.nodes.map((n, i) => renderNode(n, fill, i))}
    </svg>
  );
}

/** Full-colour logo that swaps with the active theme (navy wordmark in light, light wordmark in dark). */
export function ThemedLogo({ className, ...rest }: Omit<LogoProps, "tone">) {
  return (
    <>
      <Logo {...rest} tone="color" className={`${className ?? ""} dark:hidden`} />
      <Logo {...rest} tone="color-ondark" className={`${className ?? ""} hidden dark:block`} />
    </>
  );
}

export function LogoMark(props: Omit<LogoProps, "variant">) {
  return <Logo {...props} variant="mark" />;
}

export default Logo;
