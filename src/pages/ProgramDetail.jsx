import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import ArticleBody from '../components/common/ArticleBody';
import { ProgramCard } from '../components/cards';
import NotFound from './NotFound';

export default function ProgramDetail() {
  const { slug } = useParams();
  const item = getBySlug('program', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;

  return (
    <SingleLayout
      typeClass="_program"
      title={item.title}
      shareImage={item.image}
      crumbs={[{ label: 'Program', to: '/program' }, { label: item.title }]}
      after={<OtherItems title="Program Lainnya" items={getOthers('program', slug)} renderItem={(i) => <ProgramCard key={i.slug} item={i} />} />}
    >
      <ArticleBody image={item.image} alt={item.title} html={item.content} />
    </SingleLayout>
  );
}
