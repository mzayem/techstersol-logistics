/**
 * Lightweight animated stand-in for the R3F scene: a CSS/SVG semi on a moving
 * highway. Used for reduced motion, < 768px, no WebGL and as the first paint
 * while the 3D scene loads. Purely decorative (parent is aria-hidden).
 */
const css = `
@keyframes hf-road { to { background-position: -240px 0; } }
@keyframes hf-far { to { background-position: -600px 0; } }
@keyframes hf-near { to { background-position: -900px 0; } }
@keyframes hf-spin { to { transform: rotate(360deg); } }
@keyframes hf-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-1.5px); } }
@keyframes hf-glow { 0%,100% { opacity: .85; } 50% { opacity: 1; } }
.hf-road { background-image: repeating-linear-gradient(90deg, #f4f2ee 0 90px, transparent 90px 240px); background-size: 240px 4px; background-repeat: repeat-x; animation: hf-road 1.1s linear infinite; }
.hf-far { background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='120' fill='%230f1b2d'><path d='M0 120V70h40V40h50v50h30V55h60v65h40V30h45v90h50V60h70v60h40V45h55v75h70V65h50v55z'/></svg>"); background-size: 600px 120px; background-repeat: repeat-x; animation: hf-far 40s linear infinite; }
.hf-near { background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='900' height='90' fill='%2314243b'><path d='M0 90V60h60V35h40v55h70V50h50v40h120V28h35v62h110V55h80v35h90V40h60v50h120V62h65v28z'/><g fill='%23ffc766'><rect x='72' y='45' width='6' height='6'/><rect x='320' y='38' width='6' height='6'/><rect x='640' y='48' width='6' height='6'/></g></svg>"); background-size: 900px 90px; background-repeat: repeat-x; animation: hf-near 18s linear infinite; }
.hf-wheel { transform-box: fill-box; transform-origin: center; animation: hf-spin .5s linear infinite; }
.hf-truck { animation: hf-bob .45s ease-in-out infinite; }
.hf-head { animation: hf-glow 2.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .hf-road, .hf-far, .hf-near, .hf-wheel, .hf-truck, .hf-head { animation: none; } }
`;

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={102} r={14} fill="#0a0a0c" />
      <g className="hf-wheel">
        <circle cx={cx} cy={102} r={7} fill="#9aa3ad" />
        <rect x={cx - 1.5} y={95} width={3} height={14} fill="#f5a524" />
      </g>
    </g>
  );
}

export function HeroFallback({ day = false }: { day?: boolean }) {
  return (
    <div className="absolute inset-x-0 top-0 h-[54%] overflow-hidden bg-charcoal sm:inset-0 sm:h-auto">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className={day ? "absolute inset-0 bg-gradient-to-b from-[#6fb0ec] via-[#b9dbf7] to-[#f1ead2]" : "absolute inset-0 bg-gradient-to-b from-charcoal via-navy to-[#3a2c22]"} />
      <div className="hf-far absolute inset-x-0 bottom-[34%] h-[120px] opacity-70" />
      <div className="hf-near absolute inset-x-0 bottom-[28%] h-[90px]" />
      <div className={"absolute inset-x-0 bottom-0 h-[32%] " + (day ? "bg-[#6b727b]" : "bg-[#15191f]")} />
      <div className="absolute inset-x-0 bottom-[31.5%] h-[3px] bg-amber/70" />
      <div className="hf-road absolute inset-x-0 bottom-[14%] h-1" />
      <div className="absolute inset-x-0 bottom-[3%] h-[3px] bg-paper/50" />
      <svg
        viewBox="0 0 520 124"
        className="hf-truck absolute bottom-[12%] left-1/2 w-[min(88%,760px)] -translate-x-1/2"
        fill="none"
      >
        <rect x="0" y="8" width="352" height="82" fill="#d6dbe1" />
        <rect x="0" y="34" width="352" height="9" fill="#f5a524" />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={14 + i * 21.5} y="8" width="2" height="82" fill="#aeb5bd" />
        ))}
        <rect x="0" y="90" width="352" height="6" fill="#14171c" />
        <rect x="-3" y="82" width="4" height="12" fill="#ff2d2d" />
        <rect x="352" y="50" width="22" height="46" fill="#14171c" />
        <path d="M374 96V28h56l14 22h38v46z" fill="#12223a" />
        <path d="M430 34h26l10 18h-36z" fill="#05080c" />
        <rect x="382" y="34" width="30" height="16" fill="#05080c" />
        <rect x="381" y="12" width="3" height="48" fill="#c9d0d8" />
        <rect x="374" y="64" width="146" height="3" fill="#f5a524" />
        <rect x="512" y="64" width="10" height="26" fill="#c9d0d8" />
        <rect x="506" y="86" width="16" height="8" fill="#c9d0d8" />
        <rect className="hf-head" x="514" y="72" width="8" height="8" fill="#fff0c0" />
        <path className="hf-head" d="M522 72l90 -18v52l-90 -18z" fill="#fff0c0" opacity=".08" />
        <Wheel cx={60} /><Wheel cx={92} />
        <Wheel cx={394} /><Wheel cx={422} />
        <Wheel cx={494} />
      </svg>
    </div>
  );
}
