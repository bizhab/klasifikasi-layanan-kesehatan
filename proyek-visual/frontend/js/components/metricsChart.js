// Komponen papan skor: angka besar pencapaian model, grafik 3 fitur x 3 algoritma, dan Lihat detail.
import { escapeHtml } from "../state.js";

const URUTAN_FITUR = ["BoW", "TF-IDF", "Word2Vec"];

export function setupMetricsChart(container, dataMetrics) {
  let metrikAktif = "accuracy";

  const render = () => {
    const terbaik = dataMetrics.terbaik;
    const utama = dataMetrics.model_utama;
    const ds = dataMetrics.dataset;

    const groupsHtml = URUTAN_FITUR.map((fitur) => {
      const baris = dataMetrics.hasil.filter((item) => item.fitur === fitur);
      const itemsHtml = baris
        .map((item) => {
          const nilai = item[metrikAktif];
          const label = metrikAktif === "accuracy"
            ? `${(nilai * 100).toFixed(1).replace(".", ",")}%`
            : nilai.toFixed(4).replace(".", ",");
          const isBest = fitur === terbaik.fitur && item.algoritma === terbaik.algoritma;

          return `
            <div class="metric-bar-item">
              <div class="metric-row-top">
                <span>${escapeHtml(item.algoritma)}</span>
                <span>${label}</span>
              </div>
              <div class="metric-track">
                <div class="metric-fill ${isBest ? "best" : ""}" style="width: ${(nilai * 100).toFixed(1)}%"></div>
              </div>
            </div>
          `;
        })
        .join("");

      return `<article class="metric-group"><h4>${escapeHtml(fitur)}</h4>${itemsHtml}</article>`;
    }).join("");

    const bestVal = metrikAktif === "accuracy"
      ? `${(terbaik.accuracy * 100).toFixed(1).replace(".", ",")}%`
      : terbaik.macro_f1.toFixed(4).replace(".", ",");
    const mainVal = metrikAktif === "accuracy"
      ? `${(utama.accuracy * 100).toFixed(1).replace(".", ",")}%`
      : utama.macro_f1.toFixed(4).replace(".", ",");

    container.innerHTML = `
      <div class="score-grid">
        <div class="hero-stats">
          <div class="stat-tile wide">
            <p class="stat-big">${bestVal}</p>
            <p class="stat-label">Skor tertinggi · ${escapeHtml(terbaik.algoritma)} + ${escapeHtml(terbaik.fitur)}</p>
          </div>
          <div class="stat-tile">
            <p class="stat-big">${mainVal}</p>
            <p class="stat-label">Model utama · ${escapeHtml(utama.algoritma)}</p>
          </div>
          <div class="stat-tile">
            <p class="stat-big">${ds.total.toLocaleString("id-ID")}</p>
            <p class="stat-label">Total pertanyaan (${ds.jumlah_kelas} kelas)</p>
          </div>
        </div>
        <div class="metrics-grid">${groupsHtml}</div>
      </div>
      <details class="detail-drawer">
        <summary>Lihat detail</summary>
        <div class="detail-body">
          <p class="pipe-desc">
            Data dibagi menjadi ${ds.latih_total.toLocaleString("id-ID")} latih (${ds.latih_asli.toLocaleString("id-ID")} asli + ${ds.latih_penyeimbang} kalimat penyeimbang)
            dan ${ds.uji_total.toLocaleString("id-ID")} uji murni (${ds.uji_per_kelas} per kelas). ${escapeHtml(utama.catatan)}
          </p>
        </div>
      </details>
    `;
  };

  document.querySelectorAll("[data-metric]").forEach((btn) => {
    btn.addEventListener("click", () => {
      metrikAktif = btn.dataset.metric;
      document.querySelectorAll("[data-metric]").forEach((el) => {
        const aktif = el === btn;
        el.classList.toggle("active", aktif);
        el.setAttribute("aria-pressed", String(aktif));
      });
      render();
    });
  });

  render();
}
