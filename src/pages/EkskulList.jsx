import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { EkskulCard } from '../components/cards';

export default function EkskulList() {
  useDocumentTitle('Ekstrakurikuler');
  const items = getCollection('ekskul');
  return (
    <ArchiveLayout title="Ekstrakurikuler" crumbs={[{ label: 'Ekstrakurikuler' }]}>
      <div className="list grid _res">
        {items.map((i) => (
          <EkskulCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
