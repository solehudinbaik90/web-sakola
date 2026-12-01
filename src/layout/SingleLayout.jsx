import Breadcrumb from '../components/common/Breadcrumb';
import ShareButtons from '../components/common/ShareButtons';
import Sidebar from './Sidebar';

/**
 * Kerangka halaman detail dua kolom (konten + sidebar).
 * - typeClass: mis. "_program" (kelas jenis pada .single-content)
 * - children: isi di dalam .single-content (setelah breadcrumb & judul)
 * - after: blok setelah tombol bagikan (penulis, komentar, "... Lainnya")
 * - hideShare: sembunyikan tombol bagikan (berita menaruhnya di daftar detail)
 */
export default function SingleLayout({ typeClass, crumbs, title, shareImage, hideShare = false, related, after, children }) {
  return (
    <main id="content" className="container two-column" data-aos="fade-up" role="main">
      <div className="_col1 flexcon column gap-30">
        <div className={`single-content ${typeClass} flexcon nm column gap-20`} id="printArea">
          <Breadcrumb items={crumbs} />
          <h1>{title}</h1>
          {children}
        </div>
        {!hideShare && <ShareButtons title={title} image={shareImage} />}
        {after}
      </div>
      <Sidebar related={related} />
    </main>
  );
}
