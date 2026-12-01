import { useEffect } from 'react';

const SITE = 'SMK Nusantara';

/** Atur <title> halaman. Tanpa argumen = judul default beranda. */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} - ${SITE}` : `${SITE} | Terampil, Siap Kerja, Siap Berkarya`;
  }, [title]);
}
