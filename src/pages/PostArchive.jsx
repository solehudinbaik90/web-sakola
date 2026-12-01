import { Link, useParams } from 'react-router-dom';
import { getCategory, getTag, getAuthor, getPostsByCategory, getPostsByTag, getPostsByAuthor } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePagination from '../hooks/usePagination';
import ArchiveLayout from '../layout/ArchiveLayout';
import Pagination from '../components/common/Pagination';
import { PostCard } from '../components/cards';
import NotFound from './NotFound';

/** Arsip berita berdasarkan kategori, tag, atau penulis. kind: 'category' | 'tag' | 'author' */
export default function PostArchive({ kind }) {
  const { slug } = useParams();
  const entity = kind === 'category' ? getCategory(slug) : kind === 'tag' ? getTag(slug) : getAuthor(slug);
  const posts = !entity ? [] : kind === 'category' ? getPostsByCategory(slug) : kind === 'tag' ? getPostsByTag(slug) : getPostsByAuthor(slug);
  const { page, totalPages, pageItems, goTo } = usePagination(posts, 12);

  const label = !entity ? '' : kind === 'category' ? `Kategori: ${entity.name}` : kind === 'tag' ? `Hastag: #${entity.name}` : `Penulis: ${entity.name}`;
  useDocumentTitle(label);
  if (!entity) return <NotFound />;

  const head =
    kind === 'author' ? (
      <h1>
        Penulis: <Link to={`/author/${entity.slug}`} rel="author">{entity.name}</Link>
      </h1>
    ) : (
      <h1>{label}</h1>
    );

  return (
    <ArchiveLayout head={head} crumbs={[{ label }]}>
      <div className="grid three-col _res">
        {pageItems.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      {posts.length === 0 && <p>Belum ada berita pada bagian ini.</p>}
      <Pagination page={page} totalPages={totalPages} onChange={goTo} />
    </ArchiveLayout>
  );
}
