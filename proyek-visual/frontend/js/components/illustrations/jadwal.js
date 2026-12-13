// Ilustrasi SVG datar kategori Jadwal Dokter: dokter dengan stetoskop dan jam berputar pelan.

export function renderIlustrasiJadwal({ ukuran = "lg", animasi = true } = {}) {
  const cls = `il-svg il-${ukuran} ${animasi ? "il-animated" : "il-static"}`;
  const aria = ukuran === "lg" ? 'role="img" aria-label="Ilustrasi dokter dan jam jadwal praktek yang berputar pelan"' : 'aria-hidden="true"';

  return `
    <svg class="${cls}" viewBox="0 0 120 120" fill="none" ${aria}>
      <circle cx="60" cy="60" r="52" fill="var(--cat-jadwal-bg)" />
      <!-- Dokter -->
      <circle cx="44" cy="42" r="11.5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <path d="M25 86c0-13 8-20 19-20s19 7 19 20" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M36 67c0 8 4 12 8 12s8-4 8-12" stroke="var(--cat-jadwal)" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="44" cy="83" r="3" fill="var(--cat-jadwal)" />
      <!-- Jam dinding jadwal -->
      <circle cx="82" cy="48" r="19" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <circle cx="82" cy="48" r="2.5" fill="var(--cat-jadwal)" />
      <line x1="82" y1="48" x2="89" y2="48" stroke="var(--il-ink)" stroke-width="2.5" stroke-linecap="round" />
      <line class="il-clock-hand" x1="82" y1="48" x2="82" y2="35" stroke="var(--cat-jadwal)" stroke-width="2.5" stroke-linecap="round" />
      <!-- Kalender mini di bawah -->
      <rect x="66" y="72" width="30" height="20" rx="4" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <path d="M66 79h30" stroke="var(--cat-jadwal)" stroke-width="2.5" />
    </svg>
  `;
}
