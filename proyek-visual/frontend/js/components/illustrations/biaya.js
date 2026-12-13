// Ilustrasi SVG datar kategori Biaya Pengobatan: kasir dengan dompet/kartu dan animasi koin bergeser.

export function renderIlustrasiBiaya({ ukuran = "lg", animasi = true } = {}) {
  const cls = `il-svg il-${ukuran} ${animasi ? "il-animated" : "il-static"}`;
  const aria = ukuran === "lg" ? 'role="img" aria-label="Ilustrasi kasir dengan kartu pembayaran dan koin yang bergerak halus"' : 'aria-hidden="true"';

  return `
    <svg class="${cls}" viewBox="0 0 120 120" fill="none" ${aria}>
      <circle cx="60" cy="60" r="52" fill="var(--cat-biaya-bg)" />
      <!-- Kasir -->
      <circle cx="42" cy="40" r="10.5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <path d="M25 82c0-11 7-17 17-17s17 6 17 17" fill="var(--cat-biaya)" stroke="var(--il-ink)" stroke-width="2.5" stroke-linejoin="round" />
      <!-- Dompet / mesin bayar -->
      <rect x="60" y="54" width="38" height="28" rx="5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <path d="M60 63h38" stroke="var(--il-ink)" stroke-width="2.5" />
      <!-- Kartu pembayaran bergeser -->
      <g class="il-card-slide">
        <rect x="68" y="34" width="26" height="17" rx="3" fill="var(--cat-biaya)" stroke="var(--il-ink)" stroke-width="2.5" />
        <line x1="73" y1="42" x2="86" y2="42" stroke="var(--il-paper)" stroke-width="2.5" stroke-linecap="round" />
      </g>
      <!-- Koin -->
      <circle class="il-coin-hop" cx="56" cy="76" r="7" fill="var(--cat-biaya)" stroke="var(--il-ink)" stroke-width="2.5" />
    </svg>
  `;
}
