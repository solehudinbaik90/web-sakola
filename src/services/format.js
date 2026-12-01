// Helper format & gambar -------------------------------------------------

/** Ukuran thumbnail WordPress yang tersedia di folder /uploads */
export const SIZES = {
  thumbnail: '150x150',
  regular: '320x240',
  medium: '400x267',
  large: '768x512',
  staf: '291x400',
};

/** Ubah /uploads/2026/04/Foto.webp -> /uploads/2026/04/Foto-400x267.webp */
export function sizedImage(src, size = 'medium') {
  if (!src || !src.startsWith('/uploads/')) return src;
  const dim = SIZES[size] || size;
  return src.replace(/(\.\w+)$/, `-${dim}$1`);
}

/** Hapus HTML dari string */
export function stripHtml(html = '') {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Ringkas teks panjang */
export function truncate(text = '', max = 160) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + ' […]';
}

/** "Selasa, 31 Maret 2026" dari objek tanggal hasil ekstraksi */
export function formatDateLong(d) {
  if (!d) return '';
  return `${d.day ? d.day + ', ' : ''}${d.date} ${d.month} ${d.year}`;
}
