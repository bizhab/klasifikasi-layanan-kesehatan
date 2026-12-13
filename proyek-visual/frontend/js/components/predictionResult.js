// Komponen panggung hasil: ilustrasi animasi kategori pemenang, persentase keyakinan, dan panel detail model.
import { KATEGORI_INFO, URUTAN_LOKET, escapeHtml } from "../state.js";
import { renderIlustrasiKategori } from "./illustrations/index.js";

export function renderEmptyPrediction(panel) {
  // Menampilkan daftar lima loket layanan beserta ikon mininya sebelum pengguna mengirim pertanyaan.
  const daftarHtml = URUTAN_LOKET.map((nama) => {
    const icon = renderIlustrasiKategori(nama, { ukuran: "sm", animasi: false });
    return `<div class="loket-idle-item">${icon}<span>${escapeHtml(nama)}</span></div>`;
  }).join("");

  panel.innerHTML = `
    <p class="result-kicker">Lima layanan tujuan</p>
    <h3 class="result-title">Siap mengantar pertanyaan</h3>
    <div class="loket-idle-list">${daftarHtml}</div>
  `;
}

export function renderPredictionResult(panel, hasil) {
  // Menampilkan tokoh ilustrasi animasi kategori tujuan, skor keyakinan, dan rincian pembanding tertutup.
  const utama = hasil.prediksi_utama;
  const info = KATEGORI_INFO[utama] || { loket: "Loket", warna: "var(--accent)" };
  const skorUtama = (hasil.probabilitas[0]?.probabilitas ?? 0).toFixed(1).replace(".", ",");
  const heroSvg = renderIlustrasiKategori(utama, { ukuran: "lg", animasi: true });

  const barsHtml = hasil.probabilitas
    .map((item) => {
      const catColor = KATEGORI_INFO[item.kategori]?.warna || "var(--accent)";
      return `
        <div>
          <div class="proba-row-head">
            <span>${escapeHtml(item.kategori)}</span>
            <span>${item.probabilitas.toFixed(2).replace(".", ",")}%</span>
          </div>
          <div class="proba-track" role="progressbar" aria-valuenow="${item.probabilitas}" aria-valuemin="0" aria-valuemax="100" aria-label="Keyakinan ${escapeHtml(item.kategori)}">
            <div class="proba-fill" data-width="${item.probabilitas}" style="width: 0%; background: ${catColor};"></div>
          </div>
        </div>
      `;
    })
    .join("");

  const compareHtml = hasil.pembanding
    .map(
      (row) => `
        <tr>
          <td>${escapeHtml(row.model)}</td>
          <td>
            <span class="cat-badge" data-cat="${escapeHtml(row.prediksi)}">
              ${renderIlustrasiKategori(row.prediksi, { ukuran: "sm", animasi: false })}
              <span>${escapeHtml(row.prediksi)}</span>
            </span>
          </td>
        </tr>
      `
    )
    .join("");

  panel.innerHTML = `
    <div class="result-enter">
      <div class="result-hero">
        ${heroSvg}
        <div>
          <p class="result-kicker">${escapeHtml(info.loket)} · Diarahkan ke</p>
          <h3 class="result-title">${escapeHtml(utama)}</h3>
          <p class="result-confidence" style="color: ${info.warna};">${skorUtama}%</p>
        </div>
      </div>
      <div class="proba-list">${barsHtml}</div>
      <details class="detail-drawer">
        <summary>Lihat detail</summary>
        <div class="detail-body">
          <table class="compare-table" aria-label="Perbandingan prediksi empat model asli">
            <thead><tr><th>Model</th><th>Prediksi</th></tr></thead>
            <tbody>${compareHtml}</tbody>
          </table>
        </div>
      </details>
    </div>
  `;

  requestAnimationFrame(() => {
    panel.querySelectorAll(".proba-fill").forEach((el) => {
      el.style.width = `${el.dataset.width}%`;
    });
  });
}
