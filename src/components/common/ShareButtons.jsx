/** Tombol bagikan: Facebook, X, WhatsApp, Pinterest, Threads. */
export default function ShareButtons({ title = '', image = '' }) {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const media = encodeURIComponent(image && image.startsWith('/') ? window.location.origin + image : image);
  const link = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <div className="shareit">
      <span>Bagikan</span>
      <a className="bttn" href={`https://www.facebook.com/sharer.php?u=${u}&t=${t}`} title="Bagikan ke Facebook" {...link}>
        <i className="icofont-facebook" />
      </a>
      <a className="bttn" href={`https://twitter.com/share?url=${u}&text=${t}`} title="Bagikan ke Twitter" {...link}>
        <i className="icofont-x" />
      </a>
      <a className="bttn" href={`https://api.whatsapp.com/send?text=${u}`} title="Bagikan ke Whatsapp" {...link}>
        <i className="icofont-brand-whatsapp" />
      </a>
      <a className="bttn" href={`https://pinterest.com/pin/create/button/?url=${u}&media=${media}&description=${t}`} title="Bagikan ke Pinterest" {...link}>
        <i className="icofont-pinterest" />
      </a>
      <a className="bttn _threads" href={`https://www.threads.net/intent/post?text=${u}`} title="Bagikan ke Threads" {...link}>
        <img loading="lazy" src="/img/threads.svg" alt="Threads" />
      </a>
    </div>
  );
}
