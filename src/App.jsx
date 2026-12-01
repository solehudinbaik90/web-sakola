import { Navigate, Route, Routes } from 'react-router-dom';
import useAOS from './hooks/useAOS';
import useScrollToTop from './hooks/useScrollToTop';
import MainLayout from './layout/MainLayout';

import Home from './pages/Home';
import PengumumanList from './pages/PengumumanList';
import PengumumanDetail from './pages/PengumumanDetail';
import AgendaList from './pages/AgendaList';
import AgendaDetail from './pages/AgendaDetail';
import BeritaList from './pages/BeritaList';
import BeritaDetail from './pages/BeritaDetail';
import PostArchive from './pages/PostArchive';
import ProgramList from './pages/ProgramList';
import ProgramDetail from './pages/ProgramDetail';
import StafList from './pages/StafList';
import StafDetail from './pages/StafDetail';
import FasilitasList from './pages/FasilitasList';
import FasilitasDetail from './pages/FasilitasDetail';
import EkskulList from './pages/EkskulList';
import EkskulDetail from './pages/EkskulDetail';
import GaleriList from './pages/GaleriList';
import GaleriDetail from './pages/GaleriDetail';
import Profil from './pages/Profil';
import Ppdb from './pages/Ppdb';
import NotFound from './pages/NotFound';

import './App.css';

export default function App() {
  useAOS();
  useScrollToTop();

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="pengumuman" element={<PengumumanList />} />
        <Route path="pengumuman/:slug" element={<PengumumanDetail />} />
        <Route path="agenda" element={<AgendaList />} />
        <Route path="agenda/:slug" element={<AgendaDetail />} />

        <Route path="index-berita" element={<BeritaList />} />
        <Route path="berita" element={<Navigate to="/index-berita" replace />} />
        <Route path="category/:slug" element={<PostArchive kind="category" />} />
        <Route path="tag/:slug" element={<PostArchive kind="tag" />} />
        <Route path="author/:slug" element={<PostArchive kind="author" />} />

        <Route path="program" element={<ProgramList />} />
        <Route path="program/:slug" element={<ProgramDetail />} />
        <Route path="staf" element={<StafList />} />
        <Route path="staf/:slug" element={<StafDetail />} />
        <Route path="fasilitas" element={<FasilitasList />} />
        <Route path="fasilitas/:slug" element={<FasilitasDetail />} />
        <Route path="ekskul" element={<EkskulList />} />
        <Route path="ekskul/:slug" element={<EkskulDetail />} />
        <Route path="galeri" element={<GaleriList />} />
        <Route path="galeri/:slug" element={<GaleriDetail />} />

        <Route path="profil-sekolah" element={<Profil />} />
        <Route path="ppdb" element={<Ppdb />} />

        {/* Artikel berita memakai alamat /:slug seperti permalink WordPress asli */}
        <Route path=":slug" element={<BeritaDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
