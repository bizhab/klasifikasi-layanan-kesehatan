// Pintu masuk: menghubungkan form, API, dan panggung.
import { CONTOH, LOKET } from './config.js';
import { prediksi, modeDemo } from './api.js';
import { siapkanPanggung, antarKe } from './panggung.js';

const $ = id => document.getElementById(id);
siapkanPanggung($('panggung'));

$('contoh').innerHTML = CONTOH.map(c => `<button type="button">${c}</button>`).join('');
$('contoh').onclick = e => { if (e.target.tagName === 'BUTTON') { $('teks').value = e.target.textContent; $('form').requestSubmit(); } };

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const teks = $('teks').value.trim();
  if (!teks) { $('hasil').textContent = 'Tulis pertanyaannya dulu ya.'; return; }
  $('kirim').disabled = true;
  $('hasil').textContent = 'Pasien sedang diarahkan...';
  try {
    const { kategori, probabilitas } = await prediksi(teks);
    const p = probabilitas[kategori];
    $('hasil').innerHTML = `Menuju loket <b>${kategori}</b>${p ? ` (${(p * 100).toFixed(0)}%)` : ''}${modeDemo ? ' <small>(mode demo)</small>' : ''}`;
    tampilDetail(probabilitas);
    await antarKe(kategori);
  } catch (err) {
    $('hasil').textContent = 'Gagal: ' + err.message;
  } finally { $('kirim').disabled = false; }
});

function tampilDetail(proba) {
  $('detail').innerHTML = LOKET.map(l => {
    const v = (proba[l.nama] ?? 0) * 100;
    return `<div class="baris"><span>${l.nama}</span><i style="width:${v}%;background:${l.warna}"></i><b>${v.toFixed(0)}%</b></div>`;
  }).join('');
}
