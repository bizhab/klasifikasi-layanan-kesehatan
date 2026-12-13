// Komponen kasus salah prediksi: menyorot rasio salah dan menampilkan 10 kartu dengan ikon kategori + Lihat detail.
import { escapeHtml } from "../state.js";
import { renderIlustrasiKategori } from "./illustrations/index.js";

export function renderErrorCards(gridEl, summaryEl, dataErrors) {
  const persen = String(dataErrors.persen_salah).replace(".", ",");
  summaryEl.textContent = `${dataErrors.total_salah} dari ${dataErrors.total_uji.toLocaleString("id-ID")} pertanyaan uji (${persen}%) masih tertukar pada model utama.`;

  const cardsHtml = dataErrors.kasus
    .map((item) => {
      const ikonBenar = renderIlustrasiKategori(item.label_benar, { ukuran: "sm", animasi: false });
      const ikonPred = renderIlustrasiKategori(item.label_prediksi, { ukuran: "sm", animasi: false });

      return `
        <article class="error-card">
          <p class="error-quote">“${escapeHtml(item.teks)}”</p>
          <div class="error-labels">
            <span class="cat-badge" data-cat="${escapeHtml(item.label_benar)}">${ikonBenar}<span>${escapeHtml(item.label_benar)}</span></span>
            <span aria-hidden="true">ke</span>
            <span class="cat-badge" data-cat="${escapeHtml(item.label_prediksi)}">${ikonPred}<span>${escapeHtml(item.label_prediksi)}</span></span>
          </div>
          <details class="detail-drawer">
            <summary>Lihat detail</summary>
            <div class="detail-body">
              <p class="pipe-desc">${escapeHtml(item.catatan)}</p>
              <p class="pipe-desc" style="margin-top: 0.35rem;"><strong>Teks bersih:</strong> ${escapeHtml(item.clean_text)}</p>
            </div>
          </details>
        </article>
      `;
    })
    .join("");

  gridEl.innerHTML = `<div class="errors-grid">${cardsHtml}</div>`;
}
