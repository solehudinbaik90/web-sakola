import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Kembali ke atas halaman setiap kali rute berubah. */
export default function useScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
}
