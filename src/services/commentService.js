// Layanan komentar artikel.
// Komentar disimpan di localStorage (demo). Ganti dengan API Anda bila perlu.
const key = (slug) => `zekolla_comments_${slug}`;

export function getComments(slug) {
  try {
    return JSON.parse(localStorage.getItem(key(slug)) || '[]');
  } catch {
    return [];
  }
}

export function addComment(slug, { author, email, comment }) {
  const list = getComments(slug);
  const item = { id: Date.now(), author, email, comment, date: new Date().toISOString() };
  list.push(item);
  localStorage.setItem(key(slug), JSON.stringify(list));
  return item;
}
