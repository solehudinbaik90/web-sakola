import { useEffect, useState } from 'react';

/** true bila halaman sudah di-scroll melewati `offset` piksel */
export default function useScrolled(offset = 150) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}
