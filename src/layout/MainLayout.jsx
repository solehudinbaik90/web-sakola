import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollUp from '../components/common/ScrollUp';
import PpdbButton from '../components/common/PpdbButton';
import ThemePanel from '../components/common/ThemePanel';

/** Kerangka semua halaman: header, konten (Outlet), footer, dan tombol mengambang. */
export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <ThemePanel />
      <ScrollUp />
      <PpdbButton />
    </>
  );
}
