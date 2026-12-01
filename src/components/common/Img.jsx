import { useEffect, useState } from 'react';
import { sizedImage } from '../../services/format';

/**
 * Gambar dengan ukuran thumbnail WordPress (mis. size="medium").
 * Bila file thumbnail tidak ada, otomatis kembali ke gambar aslinya.
 */
export default function Img({ src, size, alt = '', ...rest }) {
  const wanted = size ? sizedImage(src, size) : src;
  const [current, setCurrent] = useState(wanted);

  useEffect(() => setCurrent(wanted), [wanted]);

  return (
    <img
      src={current}
      alt={alt}
      onError={() => {
        if (current !== src) setCurrent(src);
      }}
      {...rest}
    />
  );
}
