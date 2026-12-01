import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import ArticleBody from '../components/common/ArticleBody';
import DateText from '../components/common/DateText';
import { AgendaCard } from '../components/cards';
import NotFound from './NotFound';

export default function AgendaDetail() {
  const { slug } = useParams();
  const item = getBySlug('agenda', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;

  return (
    <SingleLayout
      typeClass="_agenda"
      title={item.title}
      crumbs={[{ label: 'Agenda', to: '/agenda' }, { label: item.title }]}
      after={<OtherItems title="Agenda Lainnya" items={getOthers('agenda', slug)} renderItem={(i) => <AgendaCard key={i.slug} item={i} />} />}
    >
      <ul className="_detail info flexcon column gap-10 nolist">
        <li className="_date">
          <i className="fas fa-calendar" style={{ marginTop: -2 }} />
          Jadwal:{' '}
          <b>
            <DateText date={item.date} />
          </b>
        </li>
        <li className="_time">
          <i className="fas fa-clock" />
          Waktu: <b>{item.time}</b>
        </li>
        <li className="_location">
          <i className="fas fa-map-marked-alt" />
          Lokasi: <b>{item.location}</b>
        </li>
      </ul>
      <ArticleBody html={item.content} featured={false} />
    </SingleLayout>
  );
}
