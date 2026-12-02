import { useEffect, useRef } from 'react';
import usePreloader from '../../hooks/usePreloader';
import { getSite } from '../../services/dataService';

// Bentuk halaman kanan buku (cermin dari halaman kiri)
const PAGE = 'M60 17 C 73 10, 93 10, 106 15 L106 61 C 93 56, 73 56, 60 63 Z';

/**
 * Preloader ikon buku.
 * Normalnya elemen #app-preloader sudah ada di index.html (tampil sebelum JS termuat);
 * komponen ini hanya mengendalikannya (memudar lalu menghapusnya) agar animasi tidak
 * mengulang dari awal. Bila elemen statis tidak ada, komponen merender versinya sendiri.
 * Gaya preloader ada di <style> inline pada index.html.
 */
export default function Preloader() {
  const { visible, leaving } = usePreloader();
  const site = getSite();
  const staticEl = useRef(typeof document !== 'undefined' ? document.getElementById('app-preloader') : null);

  useEffect(() => {
    if (staticEl.current) staticEl.current.dataset.managed = '1';
  }, []);

  useEffect(() => {
    const el = staticEl.current;
    if (!el) return;
    if (leaving) el.classList.add('_leaving');
    if (!visible) el.remove();
  }, [leaving, visible]);

  // Versi statis dipakai: tidak perlu merender apa pun
  if (staticEl.current) return null;
  if (!visible) return null;

  return (
    <div className={`preloader${leaving ? ' _leaving' : ''}`} role="status" aria-live="polite" aria-busy={!leaving}>
      <div className="preloader__inner">
        <svg className="preloader__book" viewBox="0 0 120 80" width="120" height="80" aria-hidden="true" focusable="false">
          <path className="book-cover" d="M60 12 C 44 4, 20 4, 6 10 L6 68 C 20 62, 44 62, 60 71 C 76 62, 100 62, 114 68 L114 10 C 100 4, 76 4, 60 12 Z" />
          <path className="book-page" d="M60 17 C 47 10, 27 10, 14 15 L14 61 C 27 56, 47 56, 60 63 Z" />
          <path className="book-page" d={PAGE} />
          <path className="book-lines" d="M22 25 C 31 22, 43 22, 52 26 M22 33 C 31 30, 43 30, 52 34 M22 41 C 31 38, 43 38, 52 42" />
          <path className="book-flip f1" d={PAGE} />
          <path className="book-flip f2" d={PAGE} />
          <path className="book-flip f3" d={PAGE} />
          <path className="book-spine" d="M60 12 L60 71" />
        </svg>
        <div className="preloader__name">{site.name}</div>
        <div className="preloader__bar" aria-hidden="true">
          <span />
        </div>
        <span className="preloader__sr">Memuat halaman…</span>
      </div>
    </div>
  );
}
