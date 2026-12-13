// Ilustrasi SVG datar kategori Informasi Obat: apoteker dengan botol resep dan pil melompat kecil.

export function renderIlustrasiObat({ ukuran = "lg", animasi = true } = {}) {
  const cls = `il-svg il-${ukuran} ${animasi ? "il-animated" : "il-static"}`;
  const aria = ukuran === "lg" ? 'role="img" aria-label="Ilustrasi apoteker dengan botol obat dan pil yang memantul ringan"' : 'aria-hidden="true"';

  return `
    <svg class="${cls}" viewBox="0 0 120 120" fill="none" ${aria}>
      <circle cx="60" cy="60" r="52" fill="var(--cat-obat-bg)" />
      <!-- Apoteker -->
      <circle cx="42" cy="42" r="11" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <path d="M24 88c0-13 8-20 18-20s18 7 18 20" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M38 76h8M42 72v8" stroke="var(--cat-obat)" stroke-width="2.5" stroke-linecap="round" />
      <!-- Botol obat -->
      <rect x="68" y="48" width="26" height="38" rx="5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <rect x="72" y="40" width="18" height="8" rx="2" fill="var(--cat-obat)" stroke="var(--il-ink)" stroke-width="2.5" />
      <rect x="73" y="59" width="16" height="16" rx="2" fill="var(--cat-obat-bg)" />
      <path d="M77 67h8M81 63v8" stroke="var(--cat-obat)" stroke-width="2.5" stroke-linecap="round" />
      <!-- Pil melompat kecil -->
      <g class="il-pill-1">
        <rect x="62" y="25" width="14" height="8" rx="4" transform="rotate(-20 69 29)" fill="var(--cat-obat)" stroke="var(--il-ink)" stroke-width="2.2" />
      </g>
      <g class="il-pill-2">
        <circle cx="94" cy="30" r="5" fill="var(--il-paper)" stroke="var(--cat-obat)" stroke-width="2.5" />
      </g>
    </svg>
  `;
}
