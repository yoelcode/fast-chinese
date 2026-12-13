import type { TipArt as TipArtKey } from '../content';
import { SandhiArt, ToneChart } from './ToneArt';

function Blocks({ parts, result }: { parts: string[]; result: string }) {
  return (
    <div className="blocks">
      {parts.map((p, i) => (
        <span key={i} className="blocks-group">
          {i > 0 && (
            <span className="blocks-op" aria-hidden="true">
              +
            </span>
          )}
          <span className="block" lang="zh-Hans">
            {p}
          </span>
        </span>
      ))}
      <span className="blocks-op" aria-hidden="true">
        =
      </span>
      <span className="block block-result" lang="zh-Hans">
        {result}
      </span>
    </div>
  );
}

function NumberBlocksArt() {
  return (
    <div className="art art-stack">
      <Blocks parts={['十', '一']} result="11" />
      <Blocks parts={['二', '十']} result="20" />
      <Blocks parts={['三', '十', '五']} result="35" />
    </div>
  );
}

function CompoundArt() {
  return (
    <div className="art art-stack">
      <Blocks parts={['日', '月']} result="明" />
      <Blocks parts={['木', '木']} result="林" />
      <Blocks parts={['人', '木']} result="休" />
    </div>
  );
}

export function TipArt({ art }: { art: TipArtKey }) {
  switch (art) {
    case 'tones':
      return <ToneChart />;
    case 'sandhi':
      return <SandhiArt />;
    case 'blocks':
      return <NumberBlocksArt />;
    case 'compound':
      return <CompoundArt />;
  }
}
