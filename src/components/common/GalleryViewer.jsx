import { useEffect, useRef, useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import Lightbox from './Lightbox';

/** Galeri foto: slider besar + thumbnail (pengganti lightSlider), klik untuk memperbesar. */
export default function GalleryViewer({ photos, title }) {
  const main = useRef(null);
  const thumbs = useRef(null);
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (main.current && thumbs.current && thumbs.current.splide) {
      main.current.sync(thumbs.current.splide);
    }
  }, [photos]);

  return (
    <div id="post-galeri">
      <Splide ref={main} aria-label={title} options={{ type: 'fade', rewind: true, pagination: false, arrows: photos.length > 1 }}>
        {photos.map((p, i) => (
          <SplideSlide key={p.src} className="lslide">
            <img src={p.src} alt={`${title} ${i + 1}`} style={{ cursor: 'zoom-in' }} onClick={() => setZoom(p.src)} />
          </SplideSlide>
        ))}
      </Splide>
      {photos.length > 1 && (
        <Splide
          ref={thumbs}
          className="gallery-thumbs lSGallery"
          aria-label="Thumbnail galeri"
          options={{ fixedWidth: 90, fixedHeight: 90, gap: 10, rewind: true, pagination: false, arrows: false, isNavigation: true, cover: true, focus: 'center' }}
        >
          {photos.map((p, i) => (
            <SplideSlide key={p.thumb + i}>
              <img src={p.thumb} alt={`Thumbnail ${i + 1}`} onError={(e) => (e.currentTarget.src = p.src)} />
            </SplideSlide>
          ))}
        </Splide>
      )}
      <Lightbox open={!!zoom} photo onClose={() => setZoom(null)}>
        {zoom && <img src={zoom} alt={title} />}
      </Lightbox>
    </div>
  );
}
