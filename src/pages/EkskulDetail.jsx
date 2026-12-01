import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import Img from '../components/common/Img';
import ArticleBody from '../components/common/ArticleBody';
import { EkskulCard } from '../components/cards';
import NotFound from './NotFound';

export default function EkskulDetail() {
  const { slug } = useParams();
  const item = getBySlug('ekskul', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;

  return (
    <SingleLayout
      typeClass="_ekskul"
      title={item.title}
      shareImage={item.image}
      crumbs={[{ label: 'Ekstrakurikuler', to: '/ekskul' }, { label: item.title }]}
      after={<OtherItems title="Ekstrakurikuler Lainnya" items={getOthers('ekskul', slug)} renderItem={(i) => <EkskulCard key={i.slug} item={i} />} />}
    >
      <div className="_featured _fullheight relative ofc">
        <Img src={item.image} alt={item.title} />
      </div>
      <ul className="_detail info gridcon two-col gap-10 nolist">
        {item.details.map((d) => (
          <li key={d.label}>
            <i className={d.icon} /> {d.label}: <b>{d.value}</b>
          </li>
        ))}
      </ul>
      <ArticleBody html={item.content} featured={false} />
    </SingleLayout>
  );
}
