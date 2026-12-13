// Mengatur adegan panggung SVG dan menggerakkan pasien menuju loket tujuan.
import { LOKET, POSISI_AWAL } from './config.js';
import { gambarPasien, gambarLoket } from './karakter.js';

let svg, pasien, posisi = POSISI_AWAL;
const tunggu = ms => new Promise(r => setTimeout(r, ms));
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function siapkanPanggung(wadah) {
  wadah.innerHTML = `<svg viewBox="0 0 1000 290" xmlns="http://www.w3.org/2000/svg">
    <rect class="tanah" x="0" y="250" width="1000" height="40"/>
    ${LOKET.map(gambarLoket).join('')}
    <g id="wadah-pasien" transform="translate(0,250)">${gambarPasien()}</g></svg>`;
  svg = wadah.querySelector('svg');
  pasien = svg.querySelector('#pasien');
  taruh(POSISI_AWAL);
}

function taruh(x) {
  pasien.style.transform = `translateX(${x}px)`;
  posisi = x;
}

async function jalanKe(x) {
  if (Math.abs(x - posisi) < 2) return;
  pasien.classList.add('jalan');
  taruh(x);
  await tunggu(diam ? 50 : 2250);
  pasien.classList.remove('jalan');
}

// Menghentikan animasi loket sebelumnya, mengembalikan pasien ke awal, lalu mengantar ke loket tujuan.
export async function antarKe(namaKategori) {
  const tujuan = LOKET.find(l => l.nama === namaKategori);
  if (!tujuan) return;
  svg.querySelectorAll('.stasiun').forEach(s => s.classList.remove('aktif'));
  pasien.classList.remove('masuk');
  await jalanKe(POSISI_AWAL);
  await jalanKe(tujuan.x);
  pasien.classList.add('masuk');
  svg.querySelector('#loket-' + tujuan.id).classList.add('aktif');
}
