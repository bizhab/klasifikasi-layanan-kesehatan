// Mode DEMO (buka halaman dengan ?demo): tebakan kata kunci sederhana,
// HANYA untuk melihat animasi tanpa backend. Bukan model asli.
const KATA = {
  'Pendaftaran Pasien': 'daftar registrasi antri akun verifikasi login kode rujuk',
  'Jadwal Dokter': 'jadwal jam praktek dokter kapan hari sabtu senin',
  'Informasi Obat': 'obat resep apotek tebus dosis',
  'Biaya Pengobatan': 'bayar biaya iuran bpjs tagihan tarif',
  'Fasilitas Kesehatan': 'fasilitas ruang rawat inap lab igd besuk kamar',
};
export async function prediksiDemo(teks) {
  const kata = teks.toLowerCase().split(/\W+/);
  const skor = Object.entries(KATA).map(([k, v]) => [k, v.split(' ').filter(w => kata.includes(w)).length + 0.1]);
  const total = skor.reduce((a, [, s]) => a + Math.exp(s * 1.6), 0);
  const probabilitas = Object.fromEntries(skor.map(([k, s]) => [k, Math.exp(s * 1.6) / total]));
  const kategori = skor.sort((a, b) => b[1] - a[1])[0][0];
  await new Promise(r => setTimeout(r, 300));
  return { kategori, probabilitas };
}
