import type { CSSProperties } from "react";
import "./catalog.css";

const artwork = {
  inkframe: (
    <>
      <path d="M48 83V29h84v54zM63 74l16-22 12 18 14-27 15 31M48 29l-6-6m90 6 6-6m-90 60-6 6m90-6 6 6" />
      <path d="M37 37v38m106-38v38M55 36h70v40H55z" opacity=".35" />
      <circle cx="72" cy="46" r="4" fill="currentColor" />
    </>
  ),
  pulsecut: (
    <>
      <path d="M32 56h116M44 38v36m16-24v12m16-35v58m16-46v34m16-26v18m16-40v62m16-39v16" />
      <path d="M45 22v68m90-68v68" strokeDasharray="2 4" opacity=".45" />
      <circle cx="124" cy="56" r="4" fill="currentColor" />
    </>
  ),
  shipbrief: (
    <>
      <path d="M52 27h65v58H52zM59 36h49M59 46h27v28H59zM92 46h16m-16 7h16m-16 7h13M117 47h12v39h-12m-53-1v7h65v-6" />
      <path d="m64 67 7-8 8 8" opacity=".4" />
      <path d="M68 50h9" strokeWidth="3" />
    </>
  ),
  rewind: (
    <>
      <path d="M39 56h102m-51 0 22-24h29m-51 24 22 24h21M51 40 39 56l12 16" />
      <path d="M90 27v58" strokeDasharray="2 4" opacity=".55" />
      <circle cx="65" cy="56" r="4" fill="currentColor" />
      <circle cx="90" cy="56" r="5" fill="currentColor" />
      <circle cx="141" cy="32" r="3" fill="currentColor" />
      <circle cx="133" cy="80" r="3" fill="currentColor" />
    </>
  ),
  writeguard: (
    <>
      <path d="M42 56h28m40 0h28M90 25l30 31-30 31-30-31zM42 50v12m96-12v12" />
      <path d="m82 56 5 5 11-12" strokeWidth="2.5" />
      <path d="M90 17v8m0 62v8" opacity=".5" />
    </>
  ),
  nightpress: (
    <>
      <path d="M60 29h52l10 10v44H60zM112 29v10h10M68 41h32M68 48h22M68 56h45M68 72h45" />
      <path d="m72 69 8-7 9 4 9-6 9 4" strokeWidth="1.8" />
      <path d="M53 35v55h62" opacity=".5" />
    </>
  ),
  framebind: (
    <>
      <path d="M49 40V29h15m52 0h15v11m0 32v11h-15m-52 0H49V72" />
      <path d="M90 23v66M43 56h94" strokeDasharray="2 4" opacity=".5" />
      <circle cx="90" cy="56" r="23" />
      <ellipse cx="90" cy="56" rx="13" ry="23" opacity=".65" />
      <circle cx="90" cy="56" r="3" fill="currentColor" />
    </>
  ),
  launchrail: (
    <>
      <path d="M40 76h100M50 76V65h27V54h26V42h27V29M122 37l8-8 8 8" />
      <path d="M61 76v9m29-9v9m26-9v9" opacity=".5" />
      <circle cx="77" cy="54" r="4" fill="currentColor" />
      <circle cx="103" cy="42" r="4" fill="currentColor" />
    </>
  ),
  stillform: (
    <>
      <path d="M45 31h90v50H45zM45 43h90M65 43v38M74 53h23v18H74zM103 53h22m-22 7h22m-22 7h15" />
      <path d="M51 37h3m4 0h3m4 0h3M51 51h8m-8 6h8m-8 6h8" opacity=".65" />
    </>
  ),
};

const generic = <path d="M56 34h68v44H56zM63 42h54M63 52h32M63 61h48M63 69h38" />;

export function SkillArt({ slug, icon, accent, className }: {
  slug: string;
  icon?: string;
  accent?: string;
  className?: string;
}) {
  const glyph = icon ?? slug;
  const drawing = Object.hasOwn(artwork, glyph) ? artwork[glyph as keyof typeof artwork] : generic;

  return (
    <div className={`skill-art${className ? ` ${className}` : ""}`} style={{ "--art-accent": accent } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 180 112" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        {drawing}
      </svg>
    </div>
  );
}
