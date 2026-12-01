import Img from './Img';

/** Gambar utama + isi artikel (HTML dari data). */
export default function ArticleBody({ image, alt, html, featured = true }) {
  return (
    <>
      {featured && image ? (
        <div className="_featured _fullheight relative ofc">
          <Img src={image} alt={alt} />
        </div>
      ) : null}
      <div className="wrap-post _artikel" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
