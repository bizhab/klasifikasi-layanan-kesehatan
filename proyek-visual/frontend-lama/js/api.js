// Modul tunggal penghubung ke backend FastAPI.
import { API_URL } from './config.js';
import { prediksiDemo } from './demo.js';

export const modeDemo = new URLSearchParams(location.search).has('demo');

// Ubah respons backend (/api/predict) menjadi format standar { kategori, probabilitas (0..1) }.
function petakan(data) {
  const kategori = data.prediksi_utama ?? data.kategori ?? data.prediksi ?? data.label;
  const proba = {};

  if (Array.isArray(data.probabilitas)) {
    for (const item of data.probabilitas) {
      proba[item.kategori] = (Number(item.probabilitas) || 0) / 100;
    }
  } else if (data.probabilitas && typeof data.probabilitas === 'object') {
    Object.assign(proba, data.probabilitas);
  }

  return { kategori, probabilitas: proba };
}

export async function prediksi(teks) {
  if (modeDemo) return prediksiDemo(teks);

  let res;
  try {
    res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ teks }),
    });
  } catch {
    throw new Error('Server tidak dapat dihubungi. Pastikan uvicorn sedang berjalan.');
  }

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(body?.detail || `Server mengembalikan kode ${res.status}.`);
  }
  return petakan(body);
}
