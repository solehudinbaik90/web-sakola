import { Link } from 'react-router-dom';
import { getProfil } from '../services/dataService';
import useDocumentTitle from '../hooks/useDocumentTitle';
import ShareButtons from '../components/common/ShareButtons';

export default function Profil() {
  const profil = getProfil();
  useDocumentTitle(profil.title);
  return (
    <main className="container flexcon nm column gap-20" data-aos="fade-up" role="main">
      <div className="crumbs">
        <Link className="crumbs__link" to="/">
          Beranda
        </Link>{' '}
        » <span className="crumbs__current">{profil.title}</span>
      </div>
      <h1>
        <Link to="/profil-sekolah">{profil.title}</Link>
      </h1>
      <div className="wrap-post" dangerouslySetInnerHTML={{ __html: profil.content }} />
      <ShareButtons title={profil.title} />
    </main>
  );
}
