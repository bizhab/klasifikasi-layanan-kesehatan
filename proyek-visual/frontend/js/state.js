// Pengelolaan tema warna, informasi lima loket layanan, dan helper sanitasi HTML.

export const URUTAN_LOKET = [
  "Pendaftaran Pasien",
  "Jadwal Dokter",
  "Informasi Obat",
  "Biaya Pengobatan",
  "Fasilitas Kesehatan",
];

export const KATEGORI_INFO = {
  "Pendaftaran Pasien": { loket: "Loket 01", singkat: "Daftar", warna: "var(--cat-daftar)" },
  "Jadwal Dokter": { loket: "Loket 02", singkat: "Jadwal", warna: "var(--cat-jadwal)" },
  "Informasi Obat": { loket: "Loket 03", singkat: "Obat", warna: "var(--cat-obat)" },
  "Biaya Pengobatan": { loket: "Loket 04", singkat: "Biaya", warna: "var(--cat-biaya)" },
  "Fasilitas Kesehatan": { loket: "Loket 05", singkat: "Faskes", warna: "var(--cat-fasilitas)" },
};

export function initTheme(toggleBtn, labelEl) {
  // Memuat preferensi mode terang atau gelap tersimpan atau mengikuti sistem perangkat.
  const tersimpan = localStorage.getItem("lima_loket_tema");
  const sistemGelap = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const temaAwal = tersimpan || (sistemGelap ? "dark" : "light");

  const terapkan = (tema) => {
    document.documentElement.setAttribute("data-theme", tema);
    const gelap = tema === "dark";
    toggleBtn.setAttribute("aria-pressed", String(gelap));
    labelEl.textContent = gelap ? "Mode Terang" : "Mode Gelap";
    localStorage.setItem("lima_loket_tema", tema);
  };

  terapkan(temaAwal);
  toggleBtn.addEventListener("click", () => {
    const sekarang = document.documentElement.getAttribute("data-theme");
    terapkan(sekarang === "dark" ? "light" : "dark");
  });
}

export function escapeHtml(teks) {
  // Mengamankan teks masukan pengguna sebelum dirender ke dalam HTML.
  return String(teks)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
