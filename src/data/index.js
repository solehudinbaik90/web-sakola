// Pusat data konten. Semua file JSON dihasilkan dari bundle HTML asli
// dan bisa diganti kapan saja dengan data dari API/CMS (lihat services/).
import site from './site.json';
import home from './home.json';
import posts from './posts.json';
import categories from './categories.json';
import tags from './tags.json';
import authors from './authors.json';
import pengumuman from './pengumuman.json';
import agenda from './agenda.json';
import program from './program.json';
import staf from './staf.json';
import fasilitas from './fasilitas.json';
import ekskul from './ekskul.json';
import galeri from './galeri.json';
import profil from './profil.json';
import ppdb from './ppdb.json';

export const db = {
  site,
  home,
  posts,
  categories,
  tags,
  authors,
  pengumuman,
  agenda,
  program,
  staf,
  fasilitas,
  ekskul,
  galeri,
  profil,
  ppdb,
};

export { default as menu } from './menu';
