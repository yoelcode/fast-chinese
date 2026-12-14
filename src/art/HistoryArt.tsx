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
  pinyin: (
    <>
      <rect x="40" y="8" width="160" height="124" rx="8" className="p" />
      <rect x="50" y="18" width="140" height="104" rx="3" className="g" />
      <path d="M100 26 h40 v40 h-40 Z M120 26 v40 M100 46 h40" className="g" />
      <path d="M108 37 h24 v17 h-24 Z M120 29 v34" />
      {[72, 104, 136, 168].map((x) => (
        <g key={x}>
          <circle cx={x} cy="98" r="8" />
          <path d={`M${x + 8} 90 v16`} />
        </g>
      ))}
      <path d="M64 81 h16 M100 85 l8 -7 M128 77 l8 7 l8 -7 M164 77 l8 7" className="a" />
    </>
  ),
  wall: (
    <>
      <path d="M0 64 L30 42 L58 56 L96 30 L128 50 L176 22 L210 36 L240 26" className="g" />
      <path d="M72 70 L40 140 M72 70 L104 140 M162 52 L124 140 M162 52 L208 140" className="g" />
      <path d="M-4 112 C30 96 50 62 72 62 C92 62 96 88 112 88 C130 88 140 46 162 46 C180 46 184 62 200 62 C214 62 226 46 244 40 L244 45 C226 51 214 68 200 68 C184 68 180 53 162 53 C142 53 132 98 112 98 C94 98 90 72 72 72 C52 72 32 108 -4 126 Z" className="p" />
      <path d="M-4 108 C30 92 50 58 72 58 C92 58 96 84 112 84 C130 84 140 42 162 42 C180 42 184 58 200 58 C214 58 226 42 244 36" strokeDasharray="3 6" />
      <path d="M152 50 V28 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 V50 Z" className="af" />
    </>
  ),
  chopsticks: (
    <g transform="translate(0 -6)">
      <path d="M48 66 C46 56 56 52 64 55 C68 45 82 44 88 49 C94 41 108 42 112 49 C120 44 134 48 132 57 C140 57 142 62 140 66" className="p" />
      <path d="M68 60 l3 -1 M90 56 l3 1 M112 58 l3 -1" className="g" />
      <path d="M44 66 H144 C144 96 122 114 94 114 C66 114 44 96 44 66 Z" className="p" />
      <path d="M82 114 L80 122 H108 L106 114" />
      <path d="M20 124 H228" className="g" />
      <path d="M186 124 C186 114 202 114 202 124" className="p" />
      <path d="M116 122 L232 107 M120 118 L234 103" className="a" />
    </g>
  ),
  noodles: (
    <>
      <path d="M78 70 C72 58 84 54 78 42 M164 70 C158 58 170 54 164 42" className="g" />
      <path d="M210 6 L120 34 M214 14 L126 40" />
      <path d="M118 36 C110 46 124 52 116 62 C112 67 118 71 114 76 M124 40 C118 50 130 56 124 66 C121 70 126 73 124 76 M130 42 C126 52 138 56 134 66 C132 70 136 73 134 76" />
      <path d="M58 76 H170 C170 104 146 122 114 122 C82 122 58 104 58 76 Z" className="p" />
      <path d="M62 90 H166" className="a" />
      <path d="M100 122 L98 128 H130 L128 122" />
    </>
  ),
  money: (
    <>
      <rect x="44" y="12" width="64" height="116" rx="2" className="p" />
      <rect x="52" y="20" width="48" height="100" className="g" />
      <path d="M58 30 h36 M62 40 v40 M70 40 v52 M78 40 v34 M86 40 v48 M94 40 v28 M58 108 h36" className="g" />
      <rect x="72" y="70" width="24" height="24" rx="2" className="af" />
      <rect x="140" y="18" width="56" height="104" rx="9" className="p" />
      <path d="M161 27 h14" />
      <path d="M152 48 h10 v10 h-10 Z M174 48 h10 v10 h-10 Z M152 70 h10 v10 h-10 Z" />
      <path d="M156 52 h2 v2 h-2 Z M178 52 h2 v2 h-2 Z M156 74 h2 v2 h-2 Z M168 48 v6 M168 62 h4 M180 64 v4 M168 72 h4 v8 M178 76 h6" />
      <path d="M158 104 h20" className="g" />
    </>
  ),
  zodiac: (
    <>
      <circle cx="120" cy="70" r="54" className="g" />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i * Math.PI) / 6;
        return <circle key={i} cx={120 + 54 * Math.sin(t)} cy={70 - 54 * Math.cos(t)} r="4.500" className="p" />;
      })}
      <path d="M120 30 V48 M120 92 V108 M115 96 l-2 10 M125 96 l2 10" />
      <ellipse cx="120" cy="70" rx="24" ry="19" className="af" />
      <path d="M109 46 h22 v5 h-22 Z M111 89 h18 v5 h-18 Z" className="p" />
    </>
  ),
  clock: (
    <>
      <path d="M16 128 H224" className="g" />
      {[
        [112, 172, 98, 128],
        [118, 166, 72, 88],
        [124, 160, 50, 62],
      ].map(([l, r, y, b]) => (
        <g key={y}>
          <rect x={l} y={y} width={r - l} height={b - y} className="p" />
          <path d={`M${l - 12} ${y - 3} Q142 ${y + 5} ${r + 12} ${y - 3} L${r - 4} ${y - 10} H${l + 4} Z`} className="p" />
        </g>
      ))}
      <path d="M134 128 v-12 a8 8 0 0 1 16 0 v12" />
      <path d="M142 40 V36" />
      <circle cx="142" cy="22" r="14" className="p" />
      <path d="M142 8 V36" />
      <ellipse cx="142" cy="22" rx="14" ry="5" transform="rotate(-24 142 22)" className="a" />
      <circle cx="74" cy="104" r="23" className="p" />
      <circle cx="74" cy="104" r="15" />
      <path d={Array.from({ length: 12 }, (_, i) => {
        const t = (i * Math.PI) / 6;
        const [c, n] = [Math.cos(t), Math.sin(t)];
        return `M${(74 + 15 * c).toFixed(1)} ${(104 + 15 * n).toFixed(1)} L${(74 + 23 * c).toFixed(1)} ${(104 + 23 * n).toFixed(1)}`;
      }).join(' ')} />
      <path d="M59 104 H89 M74 89 V119" className="g" />
      <path d="M74 104 H112" />
      <path d="M41 62 V128" />
      <rect x="28" y="44" width="26" height="18" rx="2" className="p" />
      <path d="M54 54 H62 M60 60 C56 66 62 70 58 78" />
    </>
  ),
  mooncake: (
    <>
      <circle cx="186" cy="34" r="20" className="af" />
      <ellipse cx="100" cy="104" rx="72" ry="18" className="g" />
      <path d="M48 74 V94 A52 20 0 0 0 152 94 V74" className="p" />
      <path d={[60, 74, 88, 100, 112, 126, 140].map((x) => {
        const y = 74 + 20 * Math.sqrt(1 - ((x - 100) / 52) ** 2);
        return `M${x} ${y.toFixed(1)} v18`;
      }).join(' ')} className="g" />
      <ellipse cx="100" cy="74" rx="52" ry="20" className="p" />
      <path
        d={
          'M100 65 ' +
          Array.from({ length: 12 }, (_, i) => {
            const t = ((i + 1) * Math.PI) / 6;
            return `A1 1 0 0 1 ${(100 + 30 * Math.sin(t)).toFixed(1)} ${(74 - 9 * Math.cos(t)).toFixed(1)}`;
          }).join(' ')
        }
      />
      <path d="M100 67 Q107 74 100 81 Q93 74 100 67 M86 74 Q100 70 114 74 Q100 78 86 74" />
    </>
  ),
  caravan: (
    <>
      <path d="M0 82 C40 72 96 80 150 78 C180 77 210 76 240 78" className="g" />
      <path d="M0 128 C60 116 140 134 240 120" className="g" />
      <rect x="164" y="60" width="70" height="18" className="p" />
      <path d={`M164 60 ${Array.from({ length: 7 }, () => 'v-4 h5 v4 h5').join(' ')}`} />
      <rect x="190" y="46" width="18" height="32" className="p" />
      <path d="M183 48 Q199 54 215 48 L208 40 H190 Z" className="p" />
      <path d="M194 78 v-9 a5 5 0 0 1 10 0 v9" />
      <path d="M199 40 V24" />
      <path d="M199 24 L213 28 L199 32 Z" className="af" />
      <path d="M0 104 C60 100 100 100 140 104 C180 108 210 102 240 102" />
      <g transform="translate(10 61) scale(.9)">{camel}</g>
      <g transform="translate(80 54) scale(1.05)">
        {camel}
        <circle cx="29" cy="3" r="4.500" className="p" />
        <path d="M29 8 V18 M29 12 L40 14 M29 18 L33 27" />
      </g>
    </>
  ),
  compass: (
    <g transform="translate(0 -6)">
      <path d="M36 84 L120 116 V124 L36 92 Z M120 116 L204 84 V92 L120 124 Z" className="p" />
      <path d="M36 84 L120 52 L204 84 L120 116 Z" className="p" />
      <path d="M52 84 L120 58 L188 84 L120 110 Z" className="g" />
      <path
        d={[
          [36, 84, 120, 52, 52, 84, 120, 58],
          [120, 52, 204, 84, 120, 58, 188, 84],
          [204, 84, 120, 116, 188, 84, 120, 110],
          [120, 116, 36, 84, 120, 110, 52, 84],
        ]
          .flatMap(([ax, ay, bx, by, cx, cy, dx, dy]) =>
            [0.25, 0.5, 0.75].map(
              (s) => `M${ax + (bx - ax) * s} ${ay + (by - ay) * s} L${cx + (dx - cx) * s} ${cy + (dy - cy) * s}`,
            ),
          )
          .join(' ')}
        className="g"
      />
      <ellipse cx="120" cy="84" rx="46" ry="17.500" className="p" />
      <ellipse cx="120" cy="84" rx="30" ry="11" className="g" />
      <path d="M111 85 L78 97" className="a thick" />
      <ellipse cx="126" cy="80" rx="16" ry="9" transform="rotate(-19 126 80)" className="af" />
    </g>
  ),
  canal: (
    <>
      <path d="M0 56 H92 M176 56 H240" className="g" />
      <path d="M0 124 L98 60 M240 124 L170 60" />
      <path d="M118 70 h32 M152 84 h24 M178 100 h24 M150 112 h36 M30 120 h24 M106 132 h40" className="g" />
      <path d="M84 60 Q134 10 184 60 H154 A20 20 0 0 0 114 60 Z" className="p" />
      {[
        [16, 106, 1],
        [66, 74, 0.65],
        [228, 98, 0.9],
        [192, 70, 0.6],
      ].map(([x, y, s]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 0 V-36 C-10 -34 -15 -24 -15 -8 M0 -36 C-5 -32 -7 -22 -7 -6 M0 -36 C5 -32 7 -22 7 -6 M0 -36 C10 -34 15 -24 15 -8"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d="M68 112 H140 L132 124 H76 Z" className="p" />
      <rect x="84" y="74" width="30" height="32" className="af" />
      <path d="M99 112 V66" />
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
