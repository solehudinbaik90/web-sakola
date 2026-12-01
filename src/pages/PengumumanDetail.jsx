import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import ArticleBody from '../components/common/ArticleBody';
import DateText from '../components/common/DateText';
import PrintLink from '../components/common/PrintLink';
import { PengumumanCard } from '../components/cards';
import NotFound from './NotFound';

export default function PengumumanDetail() {
  const { slug } = useParams();
  const item = getBySlug('pengumuman', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;

  return (
    <SingleLayout
      typeClass="_pengumuman"
      title={item.title}
      crumbs={[{ label: 'Pengumuman', to: '/pengumuman' }, { label: item.title }]}
      after={<OtherItems title="Pengumuman Lainnya" items={getOthers('pengumuman', slug)} renderItem={(i) => <PengumumanCard key={i.slug} item={i} />} />}
    >
      <ul className="_detail flexcon wrap col-gap-20 row-gap-10 nolist">
        <li className="_date">
          <i className="fas fa-calendar" style={{ marginTop: -2 }} /> <DateText date={item.date} />
        </li>
        <PrintLink />
      </ul>
      <ArticleBody html={item.content} featured={false} />
    </SingleLayout>
  );
}
