import { Link } from 'react-router-dom';

/** Judul section beranda: kicker kecil + judul + deskripsi + tombol "Lihat Semua". */
export default function SectionTitle({ kicker, title, desc, left = false, moreTo, moreLabel = 'Lihat Semua', className = '', children }) {
  return (
    <div className={`_title${left ? ' _left' : ''} ${className}`.trim()}>
      <h2>
        {kicker ? <span>{kicker}</span> : null} {title}
      </h2>
      {desc ? <p>{desc}</p> : null}
      {moreTo ? (
        <Link className="_more bttn" to={moreTo}>
          <i className="fas fa-chevron-right" />
          {moreLabel}
        </Link>
      ) : null}
      {children}
    </div>
  );
}
