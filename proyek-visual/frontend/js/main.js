// Pintu masuk: menghubungkan form, API, panggung pasien, dan kartu analisis.
import { CONTOH, LOKET } from './config.js';
import { prediksi, proses, modeDemo } from './api.js';
import { siapkanPanggung, antarKe, pasienBingung, pikir, sembunyikanGelembung } from './panggung.js';

const $ = id => document.getElementById(id);
const aman = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
siapkanPanggung($('panggung'));

$('contoh').innerHTML = CONTOH.map(c => `<button type="button">${aman(c)}</button>`).join('');
$('contoh').onclick = e => {
  if (e.target.tagName !== 'BUTTON') return;
  $('teks').value = e.target.textContent;
  $('form').requestSubmit();
};
$('teks').addEventListener('input', () => sembunyikanGelembung());

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const teks = $('teks').value.trim();
  if (!teks) { $('hasil').className = 'hasil'; $('hasil').textContent = 'Tulis pertanyaannya dulu ya.'; return; }
  sembunyikanGelembung();
  $('kirim').disabled = true;
  $('hasil').className = 'hasil';
  $('hasil').textContent = 'Pasien sedang berpikir...';
  pikir(true);
  try {
    const [hasil, tahap] = await Promise.all([prediksi(teks), proses(teks)]);
    pikir(false);
    tampilTahap(tahap);
    if (!hasil.valid) {
      tampilPeringatan(hasil.alasan);
      await pasienBingung(hasil.alasan);
    } else {
      tampilHasil(hasil);
      tampilProbabilitas(hasil.probabilitas);
      tampilPembanding(hasil.pembanding);
      await antarKe(hasil.kategori);
    }
  } catch (err) {
    pikir(false);
    $('hasil').className = 'hasil';
    $('hasil').textContent = 'Gagal: ' + err.message;
  } finally { $('kirim').disabled = false; }
});

function tampilPeringatan(alasan) {
  $('hasil').className = 'hasil hasil-peringatan';
  $('hasil').textContent = alasan === 'tidak_bermakna'
    ? 'Apakah anda sekarang baik-baik saja?'
    : 'Maaf, kalimatnya belum bisa kupahami. Coba tulis ulang pertanyaannya ya.';
  $('detail').innerHTML = '<p class="kosong">Tidak ditampilkan karena teks belum bisa dipahami.</p>';
  $('pembanding').innerHTML = '';
}

function tampilHasil({ kategori, probabilitas }) {
  const p = probabilitas[kategori];
  const sumber = modeDemo ? 'mode demo' : 'Logistic Regression + TF-IDF';
  $('hasil').className = 'hasil';
  $('hasil').innerHTML = `Menuju loket <b>${aman(kategori)}</b>${p ? ` (${(p * 100).toFixed(0)}%)` : ''} <small class="model-utama">· ${sumber}</small>`;
}

function tampilTahap(tahap) {
  if (!tahap?.length) { $('tahap').innerHTML = '<li class="kosong">Tahapan belum tersedia dari server.</li>'; return; }
  $('tahap').innerHTML = tahap.map((t, i) => {
    if (t.dilewati) return `<li class="kosong tahap-dilewati"><b>${aman(t.nama)}</b>: ${aman(t.hasil)}</li>`;
    const chips = t.chip?.length
      ? `<div class="chip-list">${t.chip.map(c => `<span class="chip-bobot">${aman(c.kata)} <small>${Number(c.bobot).toFixed(2)}</small></span>`).join('')}</div>`
      : '';
    return `<li><span class="no">${i + 1}</span><div><b>${aman(t.nama)}</b><code>${aman(t.hasil)}</code>${chips}</div></li>`;
  }).join('');
}

function tampilProbabilitas(proba) {
  $('detail').innerHTML = LOKET.map(l => {
    const v = (proba[l.nama] ?? 0) * 100;
    return `<div class="baris"><span>${l.singkat}</span><span class="bar"><i style="width:${v}%;background:${l.warna}"></i></span><b>${v.toFixed(0)}%</b></div>`;
  }).join('');
}

function tampilPembanding(pembanding) {
  if (!pembanding?.length) { $('pembanding').innerHTML = ''; return; }
  const warnaMap = Object.fromEntries(LOKET.map(l => [l.nama, l.warna]));
  const baris = pembanding.map(row => {
    const warna = warnaMap[row.prediksi] || 'var(--aksen)';
    return `<tr><td>${aman(row.model)}</td><td><span class="lencana-model" style="background:${warna}">${aman(row.prediksi)}</span></td></tr>`;
  }).join('');
  $('pembanding').innerHTML = `<h3>Perbandingan model</h3><table class="tabel-model"><thead><tr><th>Model</th><th>Prediksi</th></tr></thead><tbody>${baris}</tbody></table>`;
}
