import { useEffect } from 'react';

const SITE = 'Sekolah Tak Bertuan';

/** Atur <title> halaman. Tanpa argumen = judul default beranda. */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} - ${SITE}` : `${SITE} | Cerdas, Kreatif dan Religius`;
  }, [title]);
}
