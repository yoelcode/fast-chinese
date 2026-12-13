import type { ReactNode } from 'react';
import type { HistoryArt as ArtKey } from '../content';

/**
 * One small line-art scene per history card, on a 240×140 box.
 * Ink lines (`.hart`), a single cinnabar accent (`.a` / `.af`), paper fill (`.p`).
 */
const camel = (
  <>
    <path d="M8 30 C8 22 13 20 17 20 C19 9 27 9 29 20 C31 9 39 9 41 20 C46 20 49 24 50 30 Z" className="p" />
    <path d="M47 23 C54 21 53 12 55 5 L64 5 L64 10 L58 10" />
    <path d="M13 30 V46 M21 30 V46 M39 30 V46 M47 30 V46" />
    <path d="M8 29 C4 30 4 35 5 38" />
  </>
);

const SCENES: Record<ArtKey, ReactNode> = {
  oracle: (
    <>
      <path d="M120 12 C162 12 186 42 186 72 C186 104 160 128 120 128 C80 128 54 104 54 72 C54 42 78 12 120 12 Z" className="p" />
      <path d="M120 12 V128 M58 52 H182 M57 92 H183" className="g" />
      <path d="M86 62 h14 v18 h-14 Z M86 71 h14" />
      <path d="M140 108 v-14 M132 108 v-7 M148 108 v-7 M132 108 h16" />
      <path d="M146 30 a9 9 0 1 0 6 16 a7 7 0 0 1 -6 -16" />
      <path d="M92 28 l8 10 l-7 8 l5 6" className="a" />
      <path d="M150 62 l12 5 l2 12 l8 4" className="a" />
      <path d="M84 104 l10 -4 l8 6" className="a" />
    </>
  ),
  confucius: (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <rect x={57 + i * 14} y={22 + (i % 2) * 3} width="11" height="96" rx="2" className="p" />
          <path d={`M${60 + i * 14} ${58 + (i % 3) * 4} h5 M${60 + i * 14} ${68 + (i % 3) * 4} h5 M${60 + i * 14} ${78 + (i % 2) * 5} h5`} className="g" />
        </g>
      ))}
      <path d="M52 44 H188 M52 100 H188" className="a" />
    </>
  ),
  qin: (
    <>
      <path d="M24 126 H216" className="g" />
      {[70, 120, 170].map((x) => (
        <g key={x}>
          <path d={`M${x - 21} 126 V78 Q${x - 21} 60 ${x} 60 Q${x + 21} 60 ${x + 21} 78 V126`} className="p" />
          <path d={`M${x - 21} 86 H${x + 21} M${x - 21} 100 H${x + 21} M${x - 21} 114 H${x + 21} M${x - 7} 86 V126 M${x + 7} 86 V126`} className="g" />
          <circle cx={x} cy="44" r="11.500" className="p" />
          <circle cx={x + 5} cy="30" r="4.500" className="p" />
          <path d={`M${x - 9} 62 Q${x} 70 ${x + 9} 62`} className="a" />
        </g>
      ))}
    </>
  ),
  han: (
    <>
      <rect x="44" y="26" width="108" height="92" rx="3" transform="rotate(-5 98 72)" className="p" />
      <text x="96" y="94" textAnchor="middle" className="hart-zh" transform="rotate(-5 98 72)">
        汉
      </text>
      <path d="M204 16 L168 84" className="thick" />
      <path d="M168 84 C160 92 156 102 156 112 C166 108 172 100 174 90 Z" className="k" />
    </>
  ),
  silk: (
    <>
      <circle cx="196" cy="34" r="15" className="af" />
      <path d="M0 112 C40 92 72 96 112 108 C152 120 192 94 240 102" />
      <path d="M0 130 C60 116 140 134 240 120" className="g" />
      <g transform="translate(40 60)">{camel}</g>
      <g transform="translate(118 68) scale(.82)">{camel}</g>
    </>
  ),
  tang: (
    <>
      <circle cx="178" cy="42" r="25" className="af" />
      <path d="M0 122 L44 88 L70 106 L112 62 L150 110 L182 90 L240 124" />
      {[
        [104, 24],
        [88, 20],
        [72, 16],
        [56, 12],
      ].map(([y, w]) => (
        <g key={y}>
          <rect x={46 - w + 5} y={y} width={2 * w - 10} height="13" className="p" />
          <path d={`M${46 - w - 5} ${y + 2} Q46 ${y - 7} ${46 + w + 5} ${y + 2}`} />
        </g>
      ))}
      <path d="M46 50 V34" />
      <path d="M22 118 H70" />
    </>
  ),
  tea: (
    <>
      <path d="M92 56 C85 46 99 40 92 26 M112 56 C105 46 119 40 112 26 M132 56 C125 46 139 40 132 26" className="a" />
      <path d="M72 68 H152 C152 98 136 116 112 116 C88 116 72 98 72 68 Z" className="p" />
      <path d="M152 76 C174 74 172 102 147 100" />
      <path d="M56 124 H168" />
      <path d="M188 96 C202 78 220 82 224 92 C212 108 196 108 188 96 Z M188 96 L224 92" className="a" />
    </>
  ),
  song: (
    <>
      <circle cx="82" cy="70" r="46" className="p" />
      <circle cx="82" cy="70" r="35" className="g" />
      <path d="M82 24 v8 M82 108 v8 M36 70 h8 M120 70 h8" />
      <path d="M82 38 L91 70 L73 70 Z" className="af" />
      <path d="M82 102 L91 70 L73 70 Z" className="p" />
      {['一', '二', '三', '十'].map((ch, i) => (
        <g key={ch} transform={`translate(${150 + (i % 2) * 36} ${36 + Math.floor(i / 2) * 36})`}>
          <rect width="30" height="30" rx="3" className="p" />
          <text x="15" y="22" textAnchor="middle" className="hart-zh-sm">
            {ch}
          </text>
        </g>
      ))}
    </>
  ),
  ming: (
    <>
      <circle cx="208" cy="22" r="10" className="af" />
      <path d="M0 64 C40 36 70 56 100 40 C140 18 184 48 240 28" className="g" />
      <path d="M0 96 L50 66 L96 82 L150 42 L200 70 L240 52 V66 L200 84 L150 56 L96 96 L50 80 L0 110 Z" className="p" />
      <path d="M12 89 v6 M26 81 v6 M68 72 v6 M82 77 v6 M110 72 v6 M124 61 v6 M170 53 v6 M184 61 v6 M216 61 v6" className="g" />
      {[
        [40, 50],
        [140, 26],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y + 34} V${y} v-5 h5 v5 h3 v-5 h4 v5 h3 v-5 h5 v5 V${y + 34} Z`} className="p" />
          <path d={`M${x + 7} ${y + 34} v-12 a3 3 0 0 1 6 0 v12`} className="a" />
        </g>
      ))}
    </>
  ),
};

export function HistoryArt({ art, className = '' }: { art: ArtKey; className?: string }) {
  return (
    <svg className={`hart ${className}`} viewBox="0 0 240 140" aria-hidden="true">
      {SCENES[art]}
    </svg>
  );
}
