// Pengaturan terpusat: alamat API dan daftar loket.
export const API_URL = '/api/predict';

// Posisi x di dalam kanvas SVG (lebar 1000). Pasien mulai dari x = 50.
export const POSISI_AWAL = 50;

export const LOKET = [
  { id: 'pendaftaran', nama: 'Pendaftaran Pasien', x: 190, warna: '#2F7F79' },
  { id: 'jadwal',      nama: 'Jadwal Dokter',      x: 370, warna: '#4A6FA5' },
  { id: 'obat',        nama: 'Informasi Obat',     x: 550, warna: '#8467B0' },
  { id: 'biaya',       nama: 'Biaya Pengobatan',   x: 730, warna: '#BC7B34' },
  { id: 'fasilitas',   nama: 'Fasilitas Kesehatan',x: 910, warna: '#B85468' },
];

export const CONTOH = [
  'jadwal praktek dokter anak hari sabtu jam berapa?',
  'mau daftar online tapi kode verifikasi tidak masuk',
  'resep obat bisa ditebus di apotek mana?',
  'iuran bpjs dibayar tanggal berapa?',
  'jam besuk ruang rawat inap kapan?',
];
