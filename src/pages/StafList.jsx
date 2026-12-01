import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { StafCard } from '../components/cards';

export default function StafList() {
  useDocumentTitle('Staf & Guru');
  const items = getCollection('staf');
  return (
    <ArchiveLayout title="Staf & Guru" crumbs={[{ label: 'Staf & Guru' }]}>
      <div className="grid four-col _staf _res">
        {items.map((i) => (
          <StafCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
