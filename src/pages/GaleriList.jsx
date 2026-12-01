import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { GaleriCard } from '../components/cards';

export default function GaleriList() {
  useDocumentTitle('Galeri');
  const items = getCollection('galeri');
  return (
    <ArchiveLayout title="Galeri" crumbs={[{ label: 'Galeri' }]}>
      <div className="grid three-col _res">
        {items.map((i) => (
          <GaleriCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
