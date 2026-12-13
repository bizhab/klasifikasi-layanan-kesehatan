// Ilustrasi SVG datar kategori Pendaftaran Pasien: resepsionis dengan papan klip dan animasi centang.

export function renderIlustrasiPendaftaran({ ukuran = "lg", animasi = true } = {}) {
  const cls = `il-svg il-${ukuran} ${animasi ? "il-animated" : "il-static"}`;
  const aria = ukuran === "lg" ? 'role="img" aria-label="Ilustrasi resepsionis mendaftarkan pasien dengan papan klip"' : 'aria-hidden="true"';

  return `
    <svg class="${cls}" viewBox="0 0 120 120" fill="none" ${aria}>
      <circle cx="60" cy="60" r="52" fill="var(--cat-daftar-bg)" />
      <!-- Resepsionis -->
      <circle cx="44" cy="40" r="11" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <path d="M35 37c2-6 16-6 18 0" stroke="var(--cat-daftar)" stroke-width="3" stroke-linecap="round" />
      <path d="M27 78c0-11 7-17 17-17s17 6 17 17" fill="var(--cat-daftar)" stroke="var(--il-ink)" stroke-width="2.5" stroke-linejoin="round" />
      <!-- Meja loket -->
      <rect x="18" y="78" width="84" height="10" rx="5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <!-- Papan klip pendaftaran -->
      <rect x="64" y="34" width="34" height="44" rx="5" fill="var(--il-paper)" stroke="var(--il-ink)" stroke-width="2.5" />
      <rect x="74" y="30" width="14" height="7" rx="3" fill="var(--cat-daftar)" stroke="var(--il-ink)" stroke-width="2" />
      <line x1="78" y1="48" x2="91" y2="48" stroke="var(--il-muted)" stroke-width="2.5" stroke-linecap="round" />
      <line x1="78" y1="59" x2="91" y2="59" stroke="var(--il-muted)" stroke-width="2.5" stroke-linecap="round" />
      <line x1="78" y1="70" x2="88" y2="70" stroke="var(--il-muted)" stroke-width="2.5" stroke-linecap="round" />
      <!-- Tanda centang animasi -->
      <path class="il-check-1" d="M69 47l2.5 2.5 4.5-4.5" stroke="var(--cat-daftar)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <path class="il-check-2" d="M69 58l2.5 2.5 4.5-4.5" stroke="var(--cat-daftar)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <path class="il-check-3" d="M69 69l2.5 2.5 4.5-4.5" stroke="var(--cat-daftar)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}
