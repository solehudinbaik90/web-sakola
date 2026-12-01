import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Halaman tidak ditemukan');
  return (
    <main className="container flexcon nm column gap-20" role="main">
      <h1>Halaman tidak ditemukan</h1>
      <div className="wrap-post">
        <p>Maaf, halaman yang Anda cari tidak tersedia atau sudah dipindahkan.</p>
      </div>
      <Link to="/" className="bttn align-self-start">
        <i className="fas fa-home" /> Kembali ke Beranda
      </Link>
    </main>
  );
}
