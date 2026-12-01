import { Link } from 'react-router-dom';
import Img from '../common/Img';

export default function FasilitasCard({ item }) {
  const to = `/fasilitas/${item.slug}`;
  return (
    <div className="loop _fasilitas">
      <Link to={to} className="_pigura ofc" aria-label={item.title}>
        <Img src={item.image} size="regular" alt={item.title} />
      </Link>
      <div className="_content flexcon column nm gap-5">
        <h3 className="elipsis clamp2">
          <Link to={to} title={item.title}>
            {item.title}
          </Link>
        </h3>
        <div className="elipsis clamp3 _excerpt">
          <p>{item.excerpt}</p>
        </div>
        <Link to={to} title={item.title} className="_read-more">
          Selengkapnya »
        </Link>
      </div>
    </div>
  );
}
