import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { PengumumanCard } from '../components/cards';

export default function PengumumanList() {
  useDocumentTitle('Pengumuman');
  const items = getCollection('pengumuman');
  return (
    <ArchiveLayout title="Pengumuman" crumbs={[{ label: 'Pengumuman' }]}>
      <div className="grid three-col _res">
        {items.map((i) => (
          <PengumumanCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
