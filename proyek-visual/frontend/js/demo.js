// Mode DEMO (?demo): simulasi offline termasuk pengaman teks acak serta tahap 8 dan 9.
const KATA = {
  'Pendaftaran Pasien': 'daftar registrasi antri akun verifikasi login kode rujuk',
  'Jadwal Dokter': 'jadwal jam praktek dokter kapan hari sabtu senin',
  'Informasi Obat': 'obat resep apotek tebus dosis',
  'Biaya Pengobatan': 'bayar biaya iuran bpjs tagihan tarif',
  'Fasilitas Kesehatan': 'fasilitas ruang rawat inap lab igd besuk kamar',
};
const SLANG = { gk: 'tidak', ga: 'tidak', bs: 'bisa', yg: 'yang', rs: 'rumah sakit', dr: 'dokter' };
const STOP = new Set('yang di ke dari untuk dan atau apa kapan berapa saya bisa'.split(' '));

function cekValidDemo(teks) {
  const huruf = teks.toLowerCase().replace(/[^a-z]/g, '');
  if (!huruf || /(.)\1{4,}/.test(huruf)) return { valid: false, alasan: 'tidak_bermakna' };
  const vokal = (huruf.match(/[aiueo]/g) || []).length / huruf.length;
  if (vokal < 0.2 || vokal > 0.7 || /\b[bcdfghjklmnpqrstvwxyz]{6,}\b/i.test(teks)) {
    return { valid: false, alasan: 'tidak_bermakna' };
  }
  const kata = teks.toLowerCase().split(/\W+/);
  const cocok = Object.values(KATA).join(' ').split(' ').some(w => kata.includes(w));
  return cocok ? { valid: true, alasan: null } : { valid: false, alasan: 'tidak_dikenali' };
}

export async function prediksiDemo(teks) {
  await new Promise(r => setTimeout(r, 400));
  const cek = cekValidDemo(teks);
  if (!cek.valid) return { ...cek, kategori: null, probabilitas: {}, pembanding: [] };

  const kata = teks.toLowerCase().split(/\W+/);
  const skor = Object.entries(KATA).map(([k, v]) => [k, v.split(' ').filter(w => kata.includes(w)).length + 0.1]);
  const total = skor.reduce((a, [, s]) => a + Math.exp(s * 1.6), 0);
  const probabilitas = Object.fromEntries(skor.map(([k, s]) => [k, Math.exp(s * 1.6) / total]));
  const kategori = skor.sort((a, b) => b[1] - a[1])[0][0];
  return { valid: true, alasan: null, kategori, probabilitas, pembanding: [] };
}

export async function prosesDemo(teks) {
  const cek = cekValidDemo(teks);
  const lower = teks.toLowerCase();
  const huruf = lower.replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const slang = huruf.split(' ').map(k => SLANG[k] ?? k).join(' ');
  const stop = slang.split(' ').filter(k => !STOP.has(k)).join(' ');
  const hasil = [
    { nama: 'Case folding', hasil: lower },
    { nama: 'Hapus URL & HTML', hasil: lower },
    { nama: 'Normalisasi angka ulang', hasil: lower },
    { nama: 'Hapus karakter non-huruf', hasil: huruf },
    { nama: 'Normalisasi slang', hasil: slang },
    { nama: 'Hapus stopword', hasil: stop },
    { nama: 'Stemming (demo)', hasil: stop },
  ];
  if (!cek.valid) {
    hasil.push({ nama: 'Vektorisasi & Klasifikasi', hasil: 'Dilewati: teks belum bisa dipahami.', dilewati: true });
    return hasil;
  }
  const kataUnik = [...new Set(stop.split(' ').filter(Boolean))].slice(0, 4);
  const pred = await prediksiDemo(teks);
  hasil.push({
    nama: 'Vektorisasi TF-IDF (demo)',
    hasil: `${kataUnik.length} fitur aktif dari 5000`,
    chip: kataUnik.map((kata, i) => ({ kata, bobot: Number((0.65 - i * 0.1).toFixed(2)) })),
  });
  hasil.push({
    nama: 'Klasifikasi Logistic Regression (demo)',
    hasil: `${pred.kategori} (${(pred.probabilitas[pred.kategori] * 100).toFixed(0)}%)`,
  });
  return hasil;
}
