import { useParams } from 'react-router-dom';
import { getBySlug, getOthers } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SingleLayout from '../layout/SingleLayout';
import OtherItems from '../layout/OtherItems';
import ArticleBody from '../components/common/ArticleBody';
import GalleryViewer from '../components/common/GalleryViewer';
import { GaleriCard } from '../components/cards';
import NotFound from './NotFound';

export default function GaleriDetail() {
  const { slug } = useParams();
  const item = getBySlug('galeri', slug);
  useDocumentTitle(item && item.title);
  if (!item) return <NotFound />;
  const hasGallery = item.photos && item.photos.length > 0;

  return (
    <SingleLayout
      typeClass="_galeri"
      title={item.title}
      shareImage={item.image}
      crumbs={[{ label: 'Galeri', to: '/galeri' }, { label: item.title }]}
      after={<OtherItems title="Galeri Lainnya" items={getOthers('galeri', slug)} renderItem={(i) => <GaleriCard key={i.slug} item={i} />} />}
    >
      {hasGallery && <GalleryViewer photos={item.photos} title={item.title} />}
      <ArticleBody image={item.image} alt={item.title} html={item.content} featured={!hasGallery} />
    </SingleLayout>
  );
}
