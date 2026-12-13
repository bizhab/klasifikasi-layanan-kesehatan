// Ilustrasi SVG datar kategori Fasilitas Kesehatan: gedung rumah sakit, lampu berkedip, dan ambulans lewat.

export function renderIlustrasiFasilitas({ ukuran = "lg", animasi = true } = {}) {
  const cls = `il-svg il-${ukuran} ${animasi ? "il-animated" : "il-static"}`;
  const aria = ukuran === "lg" ? 'role="img" aria-label="Ilustrasi gedung rumah sakit dengan lampu berkedip dan ambulans melintas"' : 'aria-hidden="true"';

  return `
    <svg class="${cls}" viewBox="0 0 120 120" fill="none" ${aria}>
      <circle cx="60" cy="60" r="52" fill="var(--cat-fasilitas-bg)" />
      <!-- Gedung rumah sakit -->
      <rect x="30" y="32" width="60" height="54" rx="5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <rect x="52" y="23" width="16" height="9" rx="2" fill="var(--cat-fasilitas)" stroke="var(--il-ink)" stroke-width="2.2" />
      <!-- Tanda plus rumah sakit -->
      <path d="M55 46h10M60 41v10" stroke="var(--cat-fasilitas)" stroke-width="3" stroke-linecap="round" />
      <!-- Jendela & lampu berkedip -->
      <circle class="il-beacon" cx="60" cy="20" r="3" fill="var(--cat-fasilitas)" />
      <rect x="38" y="58" width="10" height="10" rx="2" fill="var(--cat-fasilitas-bg)" stroke="var(--il-ink)" stroke-width="2" />
      <rect x="72" y="58" width="10" height="10" rx="2" fill="var(--cat-fasilitas-bg)" stroke="var(--il-ink)" stroke-width="2" />
      <!-- Jalan dan ambulans melintas -->
      <line x1="20" y1="88" x2="100" y2="88" stroke="var(--il-ink)" stroke-width="2.5" stroke-linecap="round" />
      <g class="il-ambulance">
        <rect x="40" y="75" width="28" height="13" rx="3" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.2" />
        <path d="M68 79h7l3 4v5H68v-9z" fill="var(--cat-fasilitas)" stroke="var(--il-ink)" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="48" cy="88" r="3.5" fill="var(--il-ink)" />
        <circle cx="71" cy="88" r="3.5" fill="var(--il-ink)" />
      </g>
    </svg>
  `;
}
