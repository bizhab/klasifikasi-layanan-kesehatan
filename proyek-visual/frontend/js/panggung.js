// Mengatur adegan SVG, perpindahan langsung antar loket, dan ekspresi bingung pasien.
import { LOKET, LEBAR, POSISI_AWAL, BARIS_PASIEN, GERBANG } from './config.js';
import { gambarLatar, gambarPasien, gambarLoket } from './karakter.js';

const KECEPATAN = 160;                       // satuan SVG per detik agar antar-loket <= ~2,5 detik
const tunggu = ms => new Promise(r => setTimeout(r, ms));
const hemat = matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = { posisi: POSISI_AWAL, diLoket: null };
let kanvas, svg, wadah, pasien, hadap, balon;

export function siapkanPanggung(elemen) {
  elemen.innerHTML = `<svg viewBox="0 0 ${LEBAR} 300" xmlns="http://www.w3.org/2000/svg">
    ${gambarLatar()}${LOKET.map(gambarLoket).join('')}<g id="wadah-pasien">${gambarPasien()}</g></svg>`;
  kanvas = elemen;
  svg = elemen.querySelector('svg');
  wadah = svg.querySelector('#wadah-pasien');
  pasien = svg.querySelector('#pasien');
  hadap = svg.querySelector('.hadap');
  balon = svg.querySelector('.balon-teks');
  taruh(POSISI_AWAL);
}

function ikuti(x) {
  const skala = svg.clientWidth / LEBAR;
  kanvas.scrollTo({ left: x * skala - kanvas.clientWidth / 2, behavior: hemat ? 'auto' : 'smooth' });
}

function taruh(x) {
  wadah.style.transform = `translate(${x}px, ${BARIS_PASIEN}px)`;
  state.posisi = x;
}

export function pikir(aktif) {
  pasien.classList.toggle('mikir', aktif);
}

export function sembunyikanGelembung() {
  pasien.classList.remove('bingung', 'bicara');
}

async function jalanKe(x) {
  const jarak = Math.abs(x - state.posisi);
  if (jarak < 2) return;
  hadap.style.transform = `scaleX(${x > state.posisi ? 1 : -1})`;
  const durasi = hemat ? 0.05 : jarak / KECEPATAN;
  wadah.style.transitionDuration = durasi + 's';
  pasien.classList.add('jalan');
  taruh(x);
  ikuti(x);
  await tunggu(durasi * 1000 + 40);
  pasien.classList.remove('jalan');
  pasien.classList.add('berhenti');
  await tunggu(hemat ? 50 : 400);
  pasien.classList.remove('berhenti');
}

async function keluarDariLoket() {
  if (!state.diLoket) return;
  const loketLama = svg.querySelector('#loket-' + state.diLoket);
  pasien.classList.remove('masuk');
  await tunggu(hemat ? 40 : 420);
  loketLama?.classList.remove('aktif');
  await tunggu(hemat ? 40 : 300);
  state.diLoket = null;
}

// Mengantar pasien langsung ke loket tujuan tanpa kembali ke titik awal di antara loket.
export async function antarKe(namaKategori) {
  const tujuan = LOKET.find(l => l.nama === namaKategori);
  if (!tujuan) return;
  sembunyikanGelembung();
  try {
    if (state.diLoket === tujuan.id) {
      const stasiun = svg.querySelector('#loket-' + tujuan.id);
      stasiun.classList.remove('aktif');
      await new Promise(r => requestAnimationFrame(r));
      stasiun.classList.add('aktif');
      return;
    }
    if (state.diLoket) await keluarDariLoket();
    await jalanKe(tujuan.x + GERBANG);
    svg.querySelector('#loket-' + tujuan.id).classList.add('aktif');
    await tunggu(hemat ? 40 : 380);
    pasien.classList.add('masuk');
    state.diLoket = tujuan.id;
  } catch {
    pasien.classList.remove('jalan', 'berhenti', 'bingung');
  }
}

// Menampilkan animasi bingung dan gelembung bicara saat teks tidak bermakna atau tidak dikenali.
export async function pasienBingung(alasan) {
  sembunyikanGelembung();
  try {
    if (state.diLoket) await keluarDariLoket();
    if (Math.abs(state.posisi - POSISI_AWAL) >= 2) {
      await jalanKe(POSISI_AWAL);
    }
    hadap.style.transform = 'scaleX(1)';
    balon.textContent = alasan === 'tidak_bermakna'
      ? 'Apakah anda sekarang baik-baik saja?'
      : 'Maaf, kalimatnya belum bisa kupahami. Coba tulis ulang pertanyaannya ya.';
    pasien.classList.add('bingung');
    await tunggu(hemat ? 50 : 1500);
    pasien.classList.add('bicara');
  } catch {
    pasien.classList.remove('jalan', 'berhenti');
  }
}
