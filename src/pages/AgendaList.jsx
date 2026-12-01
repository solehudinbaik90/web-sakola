import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { AgendaCard } from '../components/cards';

export default function AgendaList() {
  useDocumentTitle('Agenda');
  const items = getCollection('agenda');
  return (
    <ArchiveLayout title="Agenda" crumbs={[{ label: 'Agenda' }]}>
      <div className="grid three-col _res">
        {items.map((i) => (
          <AgendaCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
