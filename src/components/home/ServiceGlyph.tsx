/*
 * Линейные рисунки услуг — в манере логотипа (гравюра: тонкий контур + штриховка).
 * Цвет — currentColor, толщина линии задаётся в CSS (.glyph). Только оформление: aria-hidden.
 */

type GlyphKey =
  | "conference"
  | "team-building"
  | "coffee-catering"
  | "wedding-kudalyk"
  | "private-party"
  | "equipment-booth";

const GLYPHS: Record<GlyphKey, React.ReactNode> = {
  // Экран на треноге, солнце-точка.
  conference: (
    <>
      <rect x="10" y="12" width="40" height="26" rx="1" />
      <path d="M14 34 22 24l6 6 8-10 10 14" />
      <path d="M30 38v8M30 46l-10 12M30 46l10 12M30 46v12" />
      <circle cx="52" cy="8" r="3.5" />
    </>
  ),
  // Костёр: поленья крест-накрест, пламя со штриховкой.
  "team-building": (
    <>
      <path d="M12 56 52 44M12 44l40 12" />
      <path d="M32 44c-9-6-8-14-2-22 1 6 4 8 6 9 1-4 0-8-2-11 9 5 13 16 6 24" />
      <path d="M29 40l3-9M33 41l3-8M36 39l2-5" />
      <circle cx="50" cy="12" r="3.5" />
    </>
  ),
  // Пиала на блюдце, пар.
  "coffee-catering": (
    <>
      <path d="M14 30h32c0 12-7 18-16 18s-16-6-16-18Z" />
      <path d="M46 34c6 0 8 4 5 8s-7 3-9 2" />
      <path d="M8 52h48" />
      <path d="M19 36l4 8M25 36l3 9M31 36l2 9" />
      <path d="M24 24c-3-4 3-6 0-11M32 24c-3-4 3-6 0-11M40 24c-3-4 3-6 0-11" />
    </>
  ),
  // Два кольца — две семьи.
  "wedding-kudalyk": (
    <>
      <circle cx="24" cy="36" r="13" />
      <circle cx="40" cy="36" r="13" />
      <path d="M20 14l4-6 4 6-4 5Z" />
      <path d="M16 44l4 3M13 38l3 3M45 44l4-3M48 38l-3 3" />
    </>
  ),
  // Гирлянда флажков над горами.
  "private-party": (
    <>
      <path d="M6 14c14 10 38 10 52 0" />
      <path d="M12 18l3 10 5-8M24 21l2 10 5-9M37 21l3 10 4-9M49 18l2 10 4-9" />
      <path d="M6 56 22 38l6 6 10-12 20 24Z" />
      <path d="M24 50l6-6M30 52l8-9M38 54l6-7" />
    </>
  ),
  // Прожектор на треноге, луч штриховкой.
  "equipment-booth": (
    <>
      <rect x="14" y="16" width="20" height="14" rx="2" transform="rotate(-20 24 23)" />
      <path d="M24 30v10M24 40l-10 18M24 40l10 18M24 40v18" />
      <path d="M34 14l22-8M36 22l22 2M35 18l22-3" />
    </>
  ),
};

export function ServiceGlyph({ name, className }: { name: GlyphKey; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      {GLYPHS[name]}
    </svg>
  );
}

/** Горы со штриховкой и солнцем — как на логотипе; водяной знак карточки. */
export function MountainMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 110"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="150" cy="22" r="13" />
      <path d="M4 104c20-8 34-20 52-38l12 8 34-58 30 42 14-18 50 64Z" />
      <path d="M72 100l26-44M84 102l22-38M96 103l16-28M108 104l10-18M138 104l12-20M150 104l8-14M162 104l5-8" />
    </svg>
  );
}

export type { GlyphKey };
