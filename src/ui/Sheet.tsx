import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface SheetProps {
  onClose: () => void;
  children: ReactNode;
  /** Full-height reading sheet instead of a compact one. */
  tall?: boolean;
  label: string;
}

/**
 * Bottom sheet on phones, centred dialog on wide screens.
 * Rendered in a portal: screens animate with transforms, which would otherwise
 * trap a fixed element inside them (and under the tab bar).
 */
export function Sheet({ onClose, children, tall = false, label }: SheetProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className={`sheet ${tall ? 'sheet-tall' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-grip" aria-hidden="true" />
        {children}
      </div>
    </div>,
    document.body,
  );
}
