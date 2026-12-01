import { Link } from 'react-router-dom';
import Img from '../common/Img';

export default function GaleriCard({ item }) {
  const to = `/galeri/${item.slug}`;
  return (
    <div className="loop _gallery">
      <Link to={to} className="_pigura ofc" aria-label={item.title}>
        <Img src={item.image} size="medium" alt={item.title} />
        {item.count > 0 && (
          <span className="img-thumb flexcon justify-center align-center gap-5">
            <i className="fas fa-camera" /> {item.count}
          </span>
        )}
      </Link>
      <div className="_content flexcon column nm gap-5">
        <h3 className="elipsis clamp2">
          <Link to={to} title={item.title}>
            {item.title}
          </Link>
        </h3>
      </div>
    </div>
  );
}
