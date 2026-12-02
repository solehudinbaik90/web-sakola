import { useEffect, useState } from 'react';

const MIN_MS = 800; // tampil minimal (agar animasi buku sempat terlihat)
const MAX_MS = 5000; // batas aman bila event "load" tidak kunjung datang
const FADE_MS = 500; // lamanya animasi menghilang (samakan dengan preloader.css)

/**
 * Mengatur siklus preloader: tampil -> (halaman selesai dimuat + waktu minimal) -> memudar -> hilang.
 * Hanya berjalan sekali, saat pertama kali situs dibuka.
 */
export default function usePreloader() {
  const [state, setState] = useState('loading'); // 'loading' | 'leaving' | 'done'

  useEffect(() => {
    let minPassed = false;
    let loaded = document.readyState === 'complete';
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setState('leaving');
      setTimeout(() => setState('done'), FADE_MS);
    };
    const check = () => {
      if (minPassed && loaded) finish();
    };

    const onLoad = () => {
      loaded = true;
      check();
    };
    const minTimer = setTimeout(() => {
      minPassed = true;
      check();
    }, MIN_MS);
    const maxTimer = setTimeout(finish, MAX_MS);

    if (!loaded) window.addEventListener('load', onLoad);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  // kunci scroll selama preloader tampil
  useEffect(() => {
    if (state === 'done') return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [state]);

  return { visible: state !== 'done', leaving: state === 'leaving' };
}
