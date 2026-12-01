import { useNavigate } from 'react-router-dom';
import { getPosts, getCategories } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePagination from '../hooks/usePagination';
import ArchiveLayout from '../layout/ArchiveLayout';
import Pagination from '../components/common/Pagination';
import { PostCard } from '../components/cards';

export default function BeritaList() {
  useDocumentTitle('Index Berita');
  const navigate = useNavigate();
  const posts = getPosts();
  const categories = getCategories();
  const { page, totalPages, pageItems, goTo } = usePagination(posts, 12);

  const onSubmit = (e) => {
    e.preventDefault();
    const cat = new FormData(e.currentTarget).get('cat');
    if (cat) navigate(`/category/${cat}`);
  };

  const head = (
    <div className="flexcon justify-between align-center head-archive gap-10">
      <h1 className="nm-all">Index Berita</h1>
      <form className="filter-archive flexcon gap-10" onSubmit={onSubmit}>
        <select name="cat" defaultValue="" aria-label="Pilih kategori">
          <option value="">Pilih Kategori</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <button type="submit">
          <i className="fas fa-search" /> Mencari
        </button>
      </form>
    </div>
  );

  return (
    <ArchiveLayout head={head} crumbs={[{ label: 'Index Berita' }]}>
      <div className="archive grid list _res">
        {pageItems.map((p) => (
          <PostCard key={p.slug} post={p} size="regular" />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} onChange={goTo} />
    </ArchiveLayout>
  );
}
