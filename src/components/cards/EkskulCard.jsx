import { Link } from 'react-router-dom';
import Img from '../common/Img';

const detail = (item, label) => (item.details.find((d) => d.label === label) || {}).value;

export default function EkskulCard({ item }) {
  const to = `/ekskul/${item.slug}`;
  const member = detail(item, 'Jumlah Anggota');
  const coach = detail(item, 'Coach');
  return (
    <div className="loop _ekskul">
      <Link to={to} className="_pigura ofc" aria-label={item.title}>
        <Img src={item.image} size="medium" alt={item.title} />
      </Link>
      <div className="_content flexcon column nm gap-5">
        <h3 className="elipsis clamp2">
          <Link to={to} title={item.title}>
            {item.title}
          </Link>
        </h3>
        <ul className="_detail flexcon column gap-5 nolist">
          {member && (
            <li className="_member">
              <i className="fas fa-users" /> Jumlah Anggota: {member}
            </li>
          )}
          {coach && (
            <li className="_coach">
              <i className="fas fa-user" /> Pengajar: {coach}
            </li>
          )}
        </ul>
        <Link to={to} title={item.title} className="_read-more">
          Selengkapnya »
        </Link>
      </div>
    </div>
  );
}
