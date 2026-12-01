import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { FasilitasCard } from '../components/cards';

export default function FasilitasList() {
  useDocumentTitle('Fasilitas');
  const items = getCollection('fasilitas');
  return (
    <ArchiveLayout title="Fasilitas" crumbs={[{ label: 'Fasilitas' }]}>
      <div className="list grid _res">
        {items.map((i) => (
          <FasilitasCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
