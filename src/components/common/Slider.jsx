import { Children } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';

// Opsi slider disalin dari theme.js asli.
const base = { type: 'loop', autoplay: true, rewind: true, gap: '20px', pagination: false };

export const PRESETS = {
  hero: { type: 'loop', autoplay: true, pagination: false },
  benefit: { ...base, perPage: 3, arrows: false, breakpoints: { 1000: { perPage: 2 }, 480: { perPage: 1 } } },
  testi: { ...base, perPage: 3, pagination: true, arrows: false, breakpoints: { 1000: { perPage: 2 }, 480: { perPage: 1 } } },
  partner: { ...base, perPage: 5, arrows: false, breakpoints: { 1000: { perPage: 4 }, 480: { perPage: 3 } } },
  onecard: { ...base },
  twocard: { ...base, perPage: 2, breakpoints: { 760: { perPage: 2 } } },
  threecard: { ...base, perPage: 3, breakpoints: { 1000: { perPage: 2 } } },
  fourcard: { ...base, perPage: 4, breakpoints: { 1000: { perPage: 3 }, 760: { perPage: 2 } } },
};

/**
 * Pembungkus Splide. Setiap child menjadi satu slide.
 * variant: salah satu kunci PRESETS. Untuk slider kartu, className otomatis
 * menjadi "post-slider _{variant}" seperti tema asli.
 */
export default function Slider({ variant = 'threecard', className, slideClassName = '', options, label, children }) {
  const isCard = ['onecard', 'twocard', 'threecard', 'fourcard'].includes(variant);
  const cls = className ?? (isCard ? `post-slider _${variant}` : '');
  const items = Children.toArray(children);
  if (!items.length) return null;

  return (
    <Splide className={cls} options={{ ...PRESETS[variant], ...options }} aria-label={label || 'Slider'}>
      {items.map((child, i) => (
        <SplideSlide key={child.key ?? i} className={slideClassName}>
          {child}
        </SplideSlide>
      ))}
    </Splide>
  );
}

export { Splide, SplideSlide };
