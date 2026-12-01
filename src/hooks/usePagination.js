import { useEffect, useMemo, useState } from 'react';

/** Paginasi sisi klien untuk daftar item. */
export default function usePagination(items, perPage = 12) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  // kembali ke halaman 1 bila jumlah item berubah (mis. pindah kategori)
  useEffect(() => {
    setPage(1);
  }, [items.length]);

  const pageItems = useMemo(
    () => items.slice((page - 1) * perPage, page * perPage),
    [items, page, perPage]
  );

  const goTo = (p) => {
    setPage(Math.min(Math.max(1, p), totalPages));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { page, totalPages, pageItems, goTo };
}
