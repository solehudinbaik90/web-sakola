import { Link } from 'react-router-dom';
import DateText from '../common/DateText';

export default function AgendaCard({ item }) {
  const to = `/agenda/${item.slug}`;
  return (
    <div className="loop _agenda">
      <div className="_start">
        <DateText date={item.date} />
      </div>
      <div className="_content flexcon column nm gap-5">
        <h3 className="elipsis clamp2">
          <Link to={to} title={item.title}>
            {item.title}
          </Link>
        </h3>
        <ul className="_detail flexcon col-gap-15 row-gap-5 nolist">
          <li className="_time">
            <i className="fas fa-clock" />
            {item.time}
          </li>
          <li className="_location">
            <i className="fas fa-map-marked-alt" /> <div className="elipsis">{item.location}</div>
          </li>
        </ul>
      </div>
    </div>
  );
}
