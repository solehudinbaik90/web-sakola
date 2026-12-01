import { Link } from 'react-router-dom';
import Img from '../common/Img';

export default function ProgramCard({ item }) {
  const to = `/program/${item.slug}`;
  return (
    <div className="loop _program">
      <Link to={to} className="_pigura ofc" aria-label={item.title}>
        <Img src={item.image} size="medium" alt={item.title} />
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
