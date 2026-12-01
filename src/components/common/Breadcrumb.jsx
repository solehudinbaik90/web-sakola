import { Link } from 'react-router-dom';

/** items: [{ label, to? }] - item terakhir dianggap halaman aktif */
export default function Breadcrumb({ items = [] }) {
  return (
    <div className="crumbs">
      <Link className="crumbs__link" to="/">
        Beranda
      </Link>
      {items.map((item, i) => (
        <span key={i}>
          {' » '}
          {item.to && i < items.length - 1 ? (
            <Link className="crumbs__link" to={item.to}>
              {item.label}
            </Link>
          ) : (
            <span className="crumbs__current">{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
