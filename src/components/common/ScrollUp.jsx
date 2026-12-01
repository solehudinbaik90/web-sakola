import useScrolled from '../../hooks/useScrolled';

/** Tombol kembali ke atas (muncul setelah scroll 150px). */
export default function ScrollUp() {
  const show = useScrolled(150);
  return (
    <span
      className={`scrollup${show ? ' _show' : ''}`}
      role="button"
      tabIndex={show ? 0 : -1}
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      onKeyDown={(e) => e.key === 'Enter' && window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <i className="fas fa-arrow-up" />
    </span>
  );
}
