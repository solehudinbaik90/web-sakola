// Struktur menu navigasi utama (sama dengan menu header tema asli).
const menu = [
  { label: 'Beranda', to: '/', icon: 'fas fa-home' },
  {
    label: 'Informasi',
    to: '/',
    icon: 'fas fa-newspaper',
    children: [
      { label: 'Pengumuman', to: '/pengumuman' },
      { label: 'Agenda', to: '/agenda' },
      { label: 'Berita', to: '/index-berita' },
    ],
  },
  { label: 'Program', to: '/program', icon: 'fas fa-graduation-cap' },
  { label: 'Staf & Guru', to: '/staf', icon: 'fas fa-user-tie' },
  { label: 'Fasilitas', to: '/fasilitas', icon: 'fas fa-tools' },
  { label: 'Ekstrakulikuler', to: '/ekskul', icon: 'fas fa-futbol' },
  { label: 'Foto & Video', to: '/galeri', icon: 'fas fa-photo-video' },
  { label: 'PPDB', to: '/ppdb' },
  { label: 'Profil Sekolah', to: '/profil-sekolah' },
];

export default menu;
