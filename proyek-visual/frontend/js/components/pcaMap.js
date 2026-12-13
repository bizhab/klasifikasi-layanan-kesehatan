// Komponen peta kedekatan kata Word2Vec (PCA 2 dimensi) dengan rincian teknis tertutup di Lihat detail.
import { escapeHtml } from "../state.js";

export function renderPcaMap(container, dataPca) {
  if (!dataPca.tersedia || !dataPca.titik.length) {
    container.innerHTML = `<p class="examples-hint">${escapeHtml(dataPca.pesan)}</p>`;
    return;
  }

  const width = 680;
  const height = 340;
  const padLeft = 44;
  const padRight = 92;
  const padY = 44;

  const xs = dataPca.titik.map((t) => t.x);
  const ys = dataPca.titik.map((t) => t.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const mapX = (x) => padLeft + ((x - minX) / (maxX - minX || 1)) * (width - padLeft - padRight);
  const mapY = (y) => height - padY - ((y - minY) / (maxY - minY || 1)) * (height - padY * 2);

  const placed = [];
  const pointsSvg = dataPca.titik
    .map((pt) => {
      const cx = mapX(pt.x);
      const cy = mapY(pt.y);
      const dekat = placed.some((p) => Math.abs(p.x - cx) < 58 && Math.abs(p.y - cy) < 18);
      placed.push({ x: cx, y: cy });
      const keKiri = cx > width - 135;
      const tx = keKiri ? cx - 9 : cx + 9;
      const ty = dekat ? cy - 8 : cy + 4;
      const anchor = keKiri ? "end" : "start";

      return `
        <g>
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="var(--accent)"></circle>
          <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" fill="var(--text-main)" font-size="13" font-family="var(--font-sans)" font-weight="600">${escapeHtml(pt.kata)}</text>
        </g>
      `;
    })
    .join("");

  container.innerHTML = `
    <svg class="pca-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Peta sebaran 13 kata layanan kesehatan hasil proyeksi PCA dua komponen">
      <line x1="${padLeft}" y1="${height / 2}" x2="${width - padRight}" y2="${height / 2}" stroke="var(--border)" stroke-dasharray="4 4" />
      <line x1="${width / 2}" y1="${padY}" x2="${width / 2}" y2="${height - padY}" stroke="var(--border)" stroke-dasharray="4 4" />
      ${pointsSvg}
    </svg>
    <details class="detail-drawer">
      <summary>Lihat detail</summary>
      <div class="detail-body">
        <p class="pipe-desc">
          ${escapeHtml(dataPca.pesan)} Variansi dijelaskan: PCA 1 (${dataPca.variansi_dijelaskan[0]}%), PCA 2 (${dataPca.variansi_dijelaskan[1]}%).
        </p>
      </div>
    </details>
  `;
}
