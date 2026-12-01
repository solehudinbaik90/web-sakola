import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import ArticleBody from '../components/common/ArticleBody';
import { FasilitasCard } from '../components/cards';
import NotFound from './NotFound';

export default function FasilitasDetail() {
  const { slug } = useParams();
  const item = getBySlug('fasilitas', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;

  return (
    <SingleLayout
      typeClass="_fasilitas"
      title={item.title}
      shareImage={item.image}
      crumbs={[{ label: 'Fasilitas', to: '/fasilitas' }, { label: item.title }]}
      after={<OtherItems title="Fasilitas Lainnya" items={getOthers('fasilitas', slug)} renderItem={(i) => <FasilitasCard key={i.slug} item={i} />} />}
    >
      <ArticleBody image={item.image} alt={item.title} html={item.content} />
    </SingleLayout>
  );
}
