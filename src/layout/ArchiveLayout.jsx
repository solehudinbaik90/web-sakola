import Breadcrumb from '../components/common/Breadcrumb';

/** Kerangka halaman arsip (daftar item) satu kolom. */
export default function ArchiveLayout({ crumbs, title, head, children }) {
  return (
    <main className="container flexcon nm column gap-20" data-aos="fade-up" role="main">
      <Breadcrumb items={crumbs} />
      {head || <h1>{title}</h1>}
      {children}
    </main>
  );
}
