// Pemeta ilustrasi SVG datar berdasarkan nama kategori layanan kesehatan.
import { renderIlustrasiBiaya } from "./biaya.js";
import { renderIlustrasiFasilitas } from "./fasilitas.js";
import { renderIlustrasiJadwal } from "./jadwal.js";
import { renderIlustrasiObat } from "./obat.js";
import { renderIlustrasiPendaftaran } from "./pendaftaran.js";

const RENDERER_KATEGORI = {
  "Pendaftaran Pasien": renderIlustrasiPendaftaran,
  "Jadwal Dokter": renderIlustrasiJadwal,
  "Informasi Obat": renderIlustrasiObat,
  "Biaya Pengobatan": renderIlustrasiBiaya,
  "Fasilitas Kesehatan": renderIlustrasiFasilitas,
};

export function renderIlustrasiKategori(kategori, opsi = {}) {
  // Mengembalikan SVG ilustrasi sesuai kategori hasil prediksi atau fallback ke pendaftaran.
  const fn = RENDERER_KATEGORI[kategori] || renderIlustrasiPendaftaran;
  return fn(opsi);
}
