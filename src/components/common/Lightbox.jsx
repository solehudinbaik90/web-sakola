import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

/** Jendela popup sederhana (pengganti Fancybox). */
export default function Lightbox({ open, onClose, photo = false, children }) {
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <div className={`_frame${photo ? ' is-photo' : ''}`} onClick={(e) => e.stopPropagation()}>
        {children}
        <button type="button" className="_close" aria-label="Tutup" onClick={onClose}>
          ×
        </button>
      </div>
    </div>,
    document.body
  );
}
