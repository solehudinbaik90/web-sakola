// Layanan pengiriman formulir PPDB.
// Tema asli mengirim ke WordPress (admin-post.php). Di versi React ini
// pengiriman dilakukan ke endpoint yang Anda atur lewat VITE_PPDB_ENDPOINT.
// Jika tidak diatur, data disimpan ke localStorage sebagai simulasi (demo).
const ENDPOINT = import.meta.env.VITE_PPDB_ENDPOINT;
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB, sama seperti validasi tema asli

export const MAX_FILE_MB = MAX_FILE_SIZE / (1024 * 1024);

export function validateFile(file) {
  if (!file) return null;
  if (file.size > MAX_FILE_SIZE) return `Ukuran file maksimal ${MAX_FILE_MB}MB`;
  const ok = /\.(jpe?g|png|pdf)$/i.test(file.name);
  return ok ? null : 'File harus JPG/JPEG/PNG/PDF';
}

export async function submitPpdb(formData) {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, { method: 'POST', body: formData });
    if (!res.ok) throw new Error('Pengiriman gagal. Silakan coba lagi.');
    return { ok: true, mode: 'endpoint' };
  }
  // Mode demo: simpan data teks (tanpa berkas) di browser
  const record = {};
  formData.forEach((value, key) => {
    record[key] = value instanceof File ? `[berkas] ${value.name}` : value;
  });
  const key = 'zekolla_ppdb_submissions';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  list.push({ ...record, submittedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(list));
  return { ok: true, mode: 'demo' };
}
