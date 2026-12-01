import { Link } from 'react-router-dom';
import DateText from '../common/DateText';

export default function PengumumanCard({ item }) {
  const to = `/pengumuman/${item.slug}`;
  return (
    <div className="loop _pengumuman">
      <div className="_content flexcon column nm gap-5">
        <h3 className="elipsis clamp2">
          <Link to={to} title={item.title}>
            {item.title}
          </Link>
        </h3>
        <ul className="_detail flexcon wrap col-gap-15 row-gap-5 nolist">
          <li className="_date">
            <DateText date={item.date} />
          </li>
        </ul>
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
