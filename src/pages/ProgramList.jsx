import { getCollection } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ArchiveLayout from '../layout/ArchiveLayout';
import { ProgramCard } from '../components/cards';

export default function ProgramList() {
  useDocumentTitle('Program');
  const items = getCollection('program');
  return (
    <ArchiveLayout title="Program" crumbs={[{ label: 'Program' }]}>
      <div className="grid three-col _res">
        {items.map((i) => (
          <ProgramCard key={i.slug} item={i} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
