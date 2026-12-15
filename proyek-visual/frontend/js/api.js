// SATU-SATUNYA file yang berkomunikasi dengan backend FastAPI.
import { API_URL, API_PREPROSES } from './config.js';
import { prediksiDemo, prosesDemo } from './demo.js';

export const modeDemo = new URLSearchParams(location.search).has('demo');

// Mengubah respons /api/predict menjadi bentuk standar untuk UI.
function petakan(data) {
  const valid = data.valid ?? true;
  const alasan = data.alasan ?? null;
  const kategori = valid ? (data.prediksi_utama ?? data.kategori ?? data.prediksi ?? data.label ?? null) : null;
  const probabilitas = {};

  if (valid && Array.isArray(data.probabilitas)) {
    for (const item of data.probabilitas) {
      probabilitas[item.kategori] = (Number(item.probabilitas) || 0) / 100;
    }
  } else if (valid && data.probabilitas && typeof data.probabilitas === 'object') {
    Object.assign(probabilitas, data.probabilitas);
  }

  const pembanding = valid && Array.isArray(data.pembanding) ? data.pembanding : [];
  return { valid, alasan, kategori, probabilitas, pembanding };
}

// Mengubah respons /api/preprocess menjadi 7 tahap pembersihan ditambah tahap 8 dan 9 bila tersedia.
function petakanTahap(data) {
  const daftar = Array.isArray(data) ? data : data.tahapan ?? data.tahap ?? data.stages ?? data.steps;
  const hasil = Array.isArray(daftar)
    ? daftar.map(t => ({ nama: t.nama ?? t.tahap ?? t.name, hasil: t.hasil ?? t.result ?? t.output ?? '' }))
    : Object.entries(data).map(([nama, h]) => ({ nama, hasil: String(h) }));

  if (data.valid === false) {
    hasil.push({ nama: 'Vektorisasi & Klasifikasi', hasil: 'Dilewati: teks belum bisa dipahami.', dilewati: true });
    return hasil;
  }

  if (data.vektor) {
    hasil.push({
      nama: data.vektor.metode || 'Vektorisasi TF-IDF',
      hasil: `${data.vektor.fitur_aktif} token aktif dari ${data.vektor.jumlah_fitur}`,
      chip: data.vektor.istilah_teratas || [],
    });
  }
  if (data.klasifikasi) {
    const p = data.klasifikasi.probabilitas?.[data.klasifikasi.kategori];
    const persen = p != null ? ` (${(Number(p) * 100).toFixed(0)}%)` : '';
    hasil.push({ nama: `Klasifikasi ${data.klasifikasi.model || 'model'}`, hasil: `${data.klasifikasi.kategori}${persen}` });
  }
  return hasil;
}

async function kirim(url, teks) {
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ teks }),
    });
  } catch {
    throw new Error('Server tidak dapat dihubungi. Pastikan uvicorn sedang berjalan.');
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.detail || `Server mengembalikan kode ${res.status}.`);
  return body;
}

export async function prediksi(teks) {
  return modeDemo ? prediksiDemo(teks) : petakan(await kirim(API_URL, teks));
}

export async function proses(teks) {
  if (modeDemo) return prosesDemo(teks);
  try { return petakanTahap(await kirim(API_PREPROSES, teks)); } catch { return null; }
}
