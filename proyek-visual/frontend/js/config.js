// Pengaturan terpusat: alamat API, daftar loket, dan ukuran adegan.
export const API_URL = '/api/predict';
export const API_PREPROSES = '/api/preprocess';

export const LEBAR = 1060;        // lebar kanvas SVG
export const POSISI_AWAL = 110;   // tempat pasien berdiri di awal
export const BARIS_PASIEN = 282;  // garis tanah tempat kaki pasien
export const DASAR_LOKET = 262;   // garis tanah bangunan loket
export const GERBANG = 39;        // jarak pintu dari titik tengah loket

export const LOKET = [
  { id: 'pendaftaran', nama: 'Pendaftaran Pasien',  singkat: 'Pendaftaran',  x: 270, warna: '#2F7F79' },
  { id: 'jadwal',      nama: 'Jadwal Dokter',       singkat: 'Jadwal Dokter',x: 440, warna: '#4A6FA5' },
  { id: 'obat',        nama: 'Informasi Obat',      singkat: 'Info Obat',    x: 610, warna: '#8467B0' },
  { id: 'biaya',       nama: 'Biaya Pengobatan',    singkat: 'Biaya',        x: 780, warna: '#C07A2C' },
  { id: 'fasilitas',   nama: 'Fasilitas Kesehatan', singkat: 'Fasilitas',    x: 950, warna: '#B85468' },
];

export const CONTOH = [
  'jadwal praktek dokter anak hari sabtu jam berapa?',
  'mau daftar online tapi kode verifikasi tidak masuk',
  'resep obat bisa ditebus di apotek mana?',
  'iuran bpjs dibayar tanggal berapa?',
  'jam besuk ruang rawat inap kapan?',
];
