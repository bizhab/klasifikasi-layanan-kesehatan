// Komponen confusion matrix interaktif TF-IDF memakai ikon mini kategori di header dan rincian per baris.
import { fetchConfusion } from "../api.js";
import { KATEGORI_INFO, escapeHtml } from "../state.js";
import { renderIlustrasiKategori } from "./illustrations/index.js";

export function setupConfusionMatrix(container) {
  let modelAktif = "lr";
  let barisAktif = 0;
  let dataAktif = null;

  const renderExplain = () => {
    const kelas = dataAktif.kelas;
    const baris = dataAktif.nilai[barisAktif];
    const namaAktual = kelas[barisAktif];
    const benar = baris[barisAktif];
    const akurasiKelas = ((benar / dataAktif.uji_per_kelas) * 100).toFixed(1).replace(".", ",");

    const listHtml = kelas
      .map(
        (nama, idx) =>
          `<li><span>${idx === barisAktif ? "<strong>Tepat</strong> · " : ""}${escapeHtml(nama)}</span><strong>${baris[idx]}</strong></li>`
      )
      .join("");

    return `
      <aside class="cm-explain" aria-live="polite">
        <span class="cat-badge" data-cat="${escapeHtml(namaAktual)}">
          ${renderIlustrasiKategori(namaAktual, { ukuran: "sm", animasi: false })}
          <span>${escapeHtml(namaAktual)}</span>
        </span>
        <p class="stat-big" style="margin-top: 0.7rem;">${benar} <span style="font-size: 1rem; color: var(--text-muted);">/ ${dataAktif.uji_per_kelas} tepat (${akurasiKelas}%)</span></p>
        <ul class="cm-breakdown">${listHtml}</ul>
        <details class="detail-drawer">
          <summary>Lihat detail</summary>
          <div class="detail-body">
            <p class="pipe-desc">
              Model ${escapeHtml(dataAktif.nama)} mencapai Accuracy ${(dataAktif.accuracy * 100).toFixed(1).replace(".", ",")}%
              dan Macro F1 ${dataAktif.macro_f1.toFixed(4).replace(".", ",")} pada ${dataAktif.total_uji.toLocaleString("id-ID")} data uji.
            </p>
          </div>
        </details>
      </aside>
    `;
  };

  const render = () => {
    if (!dataAktif) return;
    const kelas = dataAktif.kelas;
    const headersHtml = kelas
      .map((k) => {
        const singkat = KATEGORI_INFO[k]?.singkat || k;
        const ikon = renderIlustrasiKategori(k, { ukuran: "sm", animasi: false });
        return `<th scope="col" title="${escapeHtml(k)}"><div class="cm-col-head">${ikon}<span>${escapeHtml(singkat)}</span></div></th>`;
      })
      .join("");

    const rowsHtml = dataAktif.nilai
      .map((baris, rIdx) => {
        const nama = kelas[rIdx];
        const singkat = KATEGORI_INFO[nama]?.singkat || nama;
        const ikon = renderIlustrasiKategori(nama, { ukuran: "sm", animasi: false });
        const cells = baris
          .map((val, cIdx) => {
            const rasio = val / dataAktif.uji_per_kelas;
            const bg = rIdx === cIdx
              ? `rgba(11, 122, 117, ${(0.16 + rasio * 0.5).toFixed(2)})`
              : `rgba(217, 119, 6, ${(rasio * 0.45).toFixed(2)})`;
            return `<td style="background: ${bg}; font-weight: ${rIdx === cIdx ? "700" : "500"};">${val}</td>`;
          })
          .join("");

        return `
          <tr class="${rIdx === barisAktif ? "cm-row-active" : ""}">
            <th scope="row">
              <button type="button" class="cm-row-btn" data-row="${rIdx}" aria-pressed="${rIdx === barisAktif}" title="Lihat rincian ${escapeHtml(nama)}">
                ${ikon}<span>${escapeHtml(singkat)}</span>
              </button>
            </th>
            ${cells}
          </tr>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="cm-layout">
        <div class="cm-scroll-wrap">
          <table class="cm-table" aria-label="Confusion matrix ${escapeHtml(dataAktif.nama)}">
            <thead><tr><th scope="col">Asli \\ Pred</th>${headersHtml}</tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        ${renderExplain()}
      </div>
    `;

    container.querySelectorAll(".cm-row-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        barisAktif = Number(btn.dataset.row);
        render();
      });
    });
  };

  const muatModel = async (kode) => {
    modelAktif = kode;
    try {
      dataAktif = await fetchConfusion(kode);
      render();
    } catch (err) {
      container.innerHTML = `<p class="examples-hint">${escapeHtml(err.message)}</p>`;
    }
  };

  document.querySelectorAll("[data-cm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cm]").forEach((el) => {
        const aktif = el === btn;
        el.classList.toggle("active", aktif);
        el.setAttribute("aria-pressed", String(aktif));
      });
      muatModel(btn.dataset.cm);
    });
  });

  muatModel(modelAktif);
}
