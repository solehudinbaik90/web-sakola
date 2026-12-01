// Lapisan akses data (repository).
// Saat ini membaca file JSON lokal. Untuk memakai API/CMS cukup ubah
// fungsi di file ini (mis. dengan fetch) tanpa menyentuh komponen.
import { db } from '../data';

const COLLECTIONS = ['pengumuman', 'agenda', 'program', 'staf', 'fasilitas', 'ekskul', 'galeri'];

/* ------------------------------ Umum ------------------------------ */
export const getSite = () => db.site;
export const getHome = () => db.home;

export function getCollection(type) {
  if (type === 'berita') return db.posts;
  if (!COLLECTIONS.includes(type)) return [];
  return db[type];
}

export function getBySlug(type, slug) {
  return getCollection(type).find((item) => item.slug === slug) || null;
}

/** Ambil banyak item berdasarkan daftar slug (urutan sesuai daftar) */
export function getManyBySlug(type, slugs = []) {
  const list = getCollection(type);
  return slugs.map((s) => list.find((i) => i.slug === s)).filter(Boolean);
}

/** Item lain (selain slug aktif) untuk slider "... Lainnya" */
export function getOthers(type, slug, limit = 8) {
  return getCollection(type).filter((i) => i.slug !== slug).slice(0, limit);
}

/* ------------------------------ Berita ------------------------------ */
export const getPosts = () => db.posts;
export const getPostBySlug = (slug) => db.posts.find((p) => p.slug === slug) || null;
export const getLatestPosts = (limit = 5, exceptSlug) =>
  db.posts.filter((p) => p.slug !== exceptSlug).slice(0, limit);

export function getPostsByCategory(categorySlug) {
  return db.posts.filter((p) => p.categories.some((c) => c.slug === categorySlug));
}
export function getPostsByTag(tagSlug) {
  return db.posts.filter((p) => p.tags.some((t) => t.slug === tagSlug));
}
export function getPostsByAuthor(authorSlug) {
  return db.posts.filter((p) => p.author && p.author.slug === authorSlug);
}

/** Berita terkait: kategori/tag sama, lalu isi sisanya dengan berita terbaru */
export function getRelatedPosts(post, limit = 4) {
  if (!post) return [];
  const catSlugs = post.categories.map((c) => c.slug);
  const tagSlugs = post.tags.map((t) => t.slug);
  const scored = db.posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score:
        p.categories.filter((c) => catSlugs.includes(c.slug)).length * 2 +
        p.tags.filter((t) => tagSlugs.includes(t.slug)).length,
    }))
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.p);
}

export const getCategories = () => db.categories;
export const getCategory = (slug) => db.categories.find((c) => c.slug === slug) || null;
export const getTag = (slug) => db.tags.find((t) => t.slug === slug) || null;
export const getAuthor = (slug) => db.authors.find((a) => a.slug === slug) || null;

/* ------------------------------ Halaman ------------------------------ */
export const getProfil = () => db.profil;
export const getPpdb = () => db.ppdb;
