import type { ReactNode } from 'react';
import type { PictoKey } from '../content';

/**
 * The drawing each pictographic character comes from. Line art only, drawn on
 * a 120×120 box with the `.picto` stroke style, so new ones stay consistent.
 */
const DRAWINGS: Record<PictoKey, ReactNode> = {
  person: (
    <>
      <circle cx="56" cy="22" r="10" />
      <path d="M56 32 C56 50 58 60 62 70" />
      <path d="M62 70 C52 84 40 96 26 106" />
      <path d="M62 70 C72 84 84 96 98 104" />
      <path d="M56 44 C46 50 38 56 32 64" />
    </>
  ),
  mouth: (
    <>
      <path d="M14 56 C28 36 46 34 60 44 C74 34 92 36 106 56 C94 86 76 98 60 98 C44 98 26 86 14 56 Z" />
      <path d="M30 58 C46 52 74 52 90 58 C82 76 70 82 60 82 C50 82 38 76 30 58 Z" />
      <path d="M38 64 H82" />
    </>
  ),
  sun: (
    <>
      <circle cx="60" cy="60" r="26" />
      <circle cx="60" cy="60" r="3.5" className="picto-fill" />
      <path d="M60 14v10M60 96v10M14 60h10M96 60h10M27.500 27.500l7 7M85.500 85.500l7 7M92.500 27.500l-7 7M34.500 85.500l-7 7" />
    </>
  ),
  moon: <path d="M78 16 A46 46 0 1 0 78 104 A36 36 0 0 1 78 16 Z" />,
  mountain: (
    <>
      <path d="M8 102 L32 62 L44 78 L60 22 L78 76 L90 58 L112 102 Z" />
      <path d="M52 48 L60 40 L68 50" />
    </>
  ),
  tree: (
    <>
      <path d="M60 14 V108" />
      <path d="M60 50 C48 40 38 34 24 32" />
      <path d="M60 50 C72 40 82 34 96 32" />
      <path d="M60 78 C50 90 40 98 24 106" />
      <path d="M60 78 C70 90 80 98 96 106" />
    </>
  ),
  fire: (
    <>
      <path d="M60 12 C66 38 88 50 86 76 C84 96 72 108 60 108 C48 108 36 96 34 76 C33 62 42 54 46 42 C50 52 54 54 60 12 Z" />
      <path d="M18 62 C22 70 22 78 18 86" />
      <path d="M102 62 C98 70 98 78 102 86" />
    </>
  ),
  water: (
    <>
      <path d="M60 10 C50 30 70 46 60 62 C50 78 70 94 60 110" />
      <path d="M34 34 C28 46 40 56 32 70" />
      <path d="M24 78 C20 86 28 92 24 102" />
      <path d="M86 34 C92 46 80 56 88 70" />
      <path d="M96 78 C100 86 92 92 96 102" />
    </>
  ),
  bright: (
    <>
      <circle cx="38" cy="60" r="20" />
      <circle cx="38" cy="60" r="3" className="picto-fill" />
      <path d="M38 28v6M38 86v6M6 60h6M64 60h4" />
      <path d="M100 28 A34 34 0 1 0 100 92 A26 26 0 0 1 100 28 Z" />
    </>
  ),
};

/** Drawing → character, side by side. */
export function Picto({ picto, hanzi }: { picto: PictoKey; hanzi: string }) {
  return (
    <div className="picto-row">
      <svg className="picto" viewBox="0 0 120 120" aria-hidden="true">
        {DRAWINGS[picto]}
      </svg>
      <span className="picto-arrow" aria-hidden="true">
        →
      </span>
      <span className="picto-hanzi" lang="zh-Hans">
        {hanzi}
      </span>
    </div>
  );
}
