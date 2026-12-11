import type { Equipment } from "@/lib/equipment";
import { Accent, ArtGroup, Caption, Draw, Grid, LandingGear, RoadLine, Tractor, Wheel, EQ } from "./equipment-art/parts";

type Slug = Equipment["slug"];

const CAPTIONS: Record<Slug, string> = {
  "dry-van": "53′ ENCLOSED DRY VAN",
  reefer: "53′ TEMP-CONTROLLED REEFER",
  flatbed: "FLATBED · STEP DECK",
  "power-only": "POWER-ONLY · BOBTAIL",
  "box-truck": "26′ STRAIGHT BOX TRUCK",
  hotshot: "HOTSHOT · 40′ GOOSENECK",
};
const LABELS: Record<Slug, string> = {
  "dry-van": "Side-view line drawing of a semi tractor pulling a 53-foot dry van trailer",
  reefer: "Side-view line drawing of a semi tractor pulling a refrigerated trailer with a reefer unit and snowflake",
  flatbed: "Side-view line drawing of a semi tractor pulling a step deck flatbed with strapped cargo",
  "power-only": "Side-view line drawing of a bobtail semi tractor with fifth wheel and a dashed ghost trailer",
  "box-truck": "Side-view line drawing of a 26-foot straight box truck",
  hotshot: "Side-view line drawing of a dually pickup pulling a 40-foot gooseneck flatbed trailer",
};

function Snowflake({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const arms = [0, 60, 120].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const f = (n: number) => n.toFixed(1);
    const ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
    let d = `M${f(cx - ux * r)} ${f(cy - uy * r)}L${f(cx + ux * r)} ${f(cy + uy * r)}`;
    for (const t of [0.45, 0.78]) for (const sg of [1, -1]) for (const dir of [1, -1]) {
      const bx = cx + ux * r * t * dir, by = cy + uy * r * t * dir, l = r * 0.2;
      d += `M${f(bx)} ${f(by)}L${f(bx + ux * l * dir + nx * l * sg)} ${f(by + uy * l * dir + ny * l * sg)}`;
    }
    return d;
  });
  return <Accent d={arms.join("")} />;
}

function Art({ slug }: { slug: Slug }) {
  switch (slug) {
    case "dry-van": {
      const ribs = Array.from({ length: 13 }, (_, i) => 70 + i * 36);
      return (
        <>
          <Draw d="M40 90H530V236H40Z" />
          <Draw d="M530 236H600" />
          <Draw d={ribs.map((x) => `M${x} 98V228`).join("")} opacity={0.4} />
          <Draw d="M40 236V246H530V236" />
          <Accent d="M40 196H530M40 206H530" />
          <LandingGear />
          <Wheel cx={100} /><Wheel cx={148} />
          <Tractor />
        </>
      );
    }
    case "reefer":
      return (
        <>
          <Draw d="M40 90H498V236H40Z" />
          <Draw d="M498 108H538V190H498M508 120V178M518 120V178M528 120V178" />
          <Draw d="M498 236H600" />
          <Draw d="M40 236V246H498V236" />
          <Draw d="M60 218H478" opacity={0.35} />
          <Snowflake cx={268} cy={158} r={40} />
          <LandingGear x={360} />
          <Wheel cx={100} /><Wheel cx={148} />
          <Tractor />
        </>
      );
    case "flatbed":
      return (
        <>
          <Draw d="M40 236H320L336 214H520V236H40" />
          <Draw d="M40 236V246H520V236" />
          <Draw d="M508 214V154H520V214" />
          <Draw d="M90 236V176H270V236" />
          <Draw d="M90 206H270" opacity={0.4} />
          <Accent d="M130 168V236M230 168V236M120 168H140M220 168H240" />
          <Draw d="M356 214V178H474V214" /><Accent d="M392 170V222M438 170V222" />
          <Draw d="M520 236H600" />
          <LandingGear x={420} y={246} />
          <Wheel cx={100} /><Wheel cx={148} />
          <Tractor />
        </>
      );
    case "power-only":
      return (
        <>
          <g opacity={0.4}>
            <path d="M40 110H470V236H40Z" strokeDasharray="10 9" />
            <path d="M470 236H540" strokeDasharray="10 9" /><circle cx="100" cy="274" r="26" strokeDasharray="8 7" /><circle cx="148" cy="274" r="26" strokeDasharray="8 7" /><path d="M40 236V246H470V236M380 246V292" strokeDasharray="10 9" />
          </g>
          <Tractor dx={-60} fifthWheel />
        </>
      );
    case "box-truck":
      return (
        <>
          <Draw d="M70 80H530V236H70Z" />
          <Draw d="M70 236V252H722" />
          <Draw d="M530 252V150H556L580 114Q586 106 596 106H646Q660 106 666 120L690 200H712Q722 200 722 212V252" />
          <Draw d="M588 122H640L652 170H570Z" />
          <Draw d="M530 80V236" />
          <Draw d="M56 252H70M56 244V260" />
          <Accent d="M70 96H104V230H70M70 118H104M70 140H104M70 162H104M70 184H104M70 206H104" />
          <Draw d="M180 112H500M180 132H500" opacity={0.3} />
          <Wheel cx={170} /><Wheel cx={640} />
        </>
      );
    case "hotshot":
      return (
        <>
          <Draw d="M40 224H468V236H40Z" />
          <Draw d="M468 224H502L532 188H596" />
          <Draw d="M560 252V190H640V158L668 128H714Q724 128 730 138L744 176H766Q778 176 778 190V252H560" />
          <Draw d="M650 166L672 138H708L722 166Z" />
          <Draw d="M560 190H640" />
          <Draw d="M596 188V206" />
          <Draw d="M770 196V208" />
          <Accent d="M40 160H468M40 150V170M468 150V170M56 152L40 160L56 168M452 152L468 160L452 168" opacity={0.9} />
          <Draw d="M110 224V204H250V224M110 214H250" opacity={0.6} />
          <Accent d="M160 196V224M210 196V224" />
          <Wheel cx={130} /><Wheel cx={178} />
          <circle cx={586} cy={272} r={28} opacity={0.4} /><Wheel cx={600} cy={272} r={28} /><Draw d="M566 272A34 34 0 0 1 634 272" /><Draw d="M704 272A34 34 0 0 1 772 272" />
          <Wheel cx={738} cy={272} r={28} />
        </>
      );
  }
}

export function EquipmentArt({ slug, caption, className, tight }: { slug: Equipment["slug"]; caption?: string; className?: string; tight?: boolean }) {
  const gid = `eq-grid-${slug}`;
  const text = caption ?? CAPTIONS[slug];
  return (
    <svg viewBox={tight ? "16 44 784 270" : "0 0 800 360"} role="img" aria-label={LABELS[slug]} className={`eq-art block h-auto w-full ${className ?? ""}`} style={{ background: EQ.panel }}>
      <Grid id={gid} />
      <Caption text={text} />
      <RoadLine />
      <ArtGroup>
        <path className="eq-speed" opacity={0} d="M4 150H34M12 190H36M2 226H30" stroke={EQ.accent} />
        <Art slug={slug} />
      </ArtGroup>
    </svg>
  );
}
