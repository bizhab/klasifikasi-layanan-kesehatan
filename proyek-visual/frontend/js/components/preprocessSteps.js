// Komponen pembersihan teks: menampilkan kata kunci hasil akhir dan menyembunyikan 7 tahap teknis di Lihat detail.
import { postPreprocess } from "../api.js";
import { escapeHtml } from "../state.js";

export function createPreprocessViewer(container) {
  let timer = null;

  const renderPlaceholder = () => {
    container.innerHTML = `<div class="token-summary"><span class="examples-hint">Ketik pertanyaan di atas untuk melihat kata kunci yang tersaring.</span></div>`;
  };

  const renderSteps = (data) => {
    const tokensHtml = data.tokens.length
      ? data.tokens.map((t) => `<span class="token-pill">${escapeHtml(t)}</span>`).join("")
      : `<span class="examples-hint">Tidak ada kata kunci yang tersisa setelah pembersihan.</span>`;

    const stepsHtml = data.tahapan
      .map(
        (step) => `
          <article class="pipe-step">
            <div class="pipe-step-head">${step.nomor}. ${escapeHtml(step.nama)}</div>
            <p class="pipe-desc">${escapeHtml(step.penjelasan)}</p>
            <p class="pipe-out">${step.hasil ? escapeHtml(step.hasil) : "<em>(kosong)</em>"}</p>
          </article>
        `
      )
      .join("");

    container.innerHTML = `
      <div class="token-summary" aria-label="Kata kunci hasil pembersihan">${tokensHtml}</div>
      <details class="detail-drawer">
        <summary>Lihat detail</summary>
        <div class="detail-body">
          <div class="pipeline-list">${stepsHtml}</div>
        </div>
      </details>
    `;
  };

  const update = (teks) => {
    clearTimeout(timer);
    const bersih = teks.trim();
    if (!bersih) {
      renderPlaceholder();
      return;
    }
    timer = setTimeout(async () => {
      try {
        const hasil = await postPreprocess(bersih);
        renderSteps(hasil);
      } catch (err) {
        container.innerHTML = `<p class="examples-hint">${escapeHtml(err.message)}</p>`;
      }
    }, 180);
  };

  renderPlaceholder();
  return { update };
}
