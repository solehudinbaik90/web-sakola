import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

/** Inisialisasi AOS (animasi scroll) sekali, dan segarkan saat pindah halaman. */
export default function useAOS() {
  const { pathname } = useLocation();

  useEffect(() => {
    AOS.init({ delay: 300, easing: 'ease-in-out', once: true });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => AOS.refreshHard(), 150);
    return () => clearTimeout(t);
  }, [pathname]);
}
