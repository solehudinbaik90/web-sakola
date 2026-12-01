/** Navigasi halaman untuk arsip. Tidak tampil bila hanya 1 halaman. */
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const go = (p) => (e) => {
    e.preventDefault();
    onChange(p);
  };
  return (
    <div className="pagination" role="navigation" aria-label="Halaman">
      {page > 1 && (
        <a href="#prev" onClick={go(page - 1)}>
          «
        </a>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) =>
        p === page ? (
          <span key={p} className="current">
            {p}
          </span>
        ) : (
          <a key={p} href={`#halaman-${p}`} onClick={go(p)}>
            {p}
          </a>
        )
      )}
      {page < totalPages && (
        <a href="#next" onClick={go(page + 1)}>
          »
        </a>
      )}
    </div>
  );
}
