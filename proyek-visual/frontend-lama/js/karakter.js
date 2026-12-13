// Gambar SVG datar untuk karakter pasien dan kelima loket layanan.

export function gambarPasien() {
  // Tinggi total ~74 unit agar proporsional dengan pintu loket (tinggi 58 unit).
  return `<g id="pasien"><g class="badan">
    <g class="nafas">
      <g class="kaki kiri"><rect x="-7" y="-26" width="5.5" height="26" rx="2.75" fill="#34506B"/></g>
      <g class="kaki kanan"><rect x="1.5" y="-26" width="5.5" height="26" rx="2.75" fill="#34506B"/></g>
      <rect x="-10" y="-56" width="20" height="32" rx="7" fill="#E9A23B"/>
      <g class="lengan kiri"><rect x="-15" y="-53" width="5.5" height="22" rx="2.75" fill="#E9A23B"/></g>
      <g class="lengan kanan"><rect x="9.5" y="-53" width="5.5" height="22" rx="2.75" fill="#E9A23B"/></g>
      <circle cy="-65" r="9" fill="#F2C9A5"/>
      <path d="M-9 -68 q9 -11 18 0" fill="#3A2A22"/>
    </g></g></g>`;
}

// Alat peraga tiap loket ditempatkan di area y = -116..-66 agar tidak menimpa pintu (y = -58..0).
const ISI = {
  pendaftaran: `<rect x="-22" y="-116" width="44" height="46" rx="6" fill="#fff"/>
    <line x1="-2" y1="-102" x2="14" y2="-102" stroke="#C9D9D5" stroke-width="3" stroke-linecap="round"/>
    <line x1="-2" y1="-91" x2="14" y2="-91" stroke="#C9D9D5" stroke-width="3" stroke-linecap="round"/>
    <line x1="-2" y1="-80" x2="10" y2="-80" stroke="#C9D9D5" stroke-width="3" stroke-linecap="round"/>
    <path class="centang" d="M-15 -92 l5 6 l10 -12" fill="none" stroke="#2F7F79" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  jadwal: `<circle cx="0" cy="-93" r="21" fill="#fff"/>
    <circle cx="0" cy="-93" r="2.5" fill="#4A6FA5"/>
    <line x1="0" y1="-93" x2="10" y2="-93" stroke="#16302F" stroke-width="2.5" stroke-linecap="round"/>
    <line class="jarum" x1="0" y1="-93" x2="0" y2="-109" stroke="#4A6FA5" stroke-width="2.5" stroke-linecap="round"/>`,
  obat: `<g>
    <rect class="pil" x="-30" y="-104" width="14" height="26" rx="7" fill="#fff"/>
    <rect class="pil" x="-7" y="-104" width="14" height="26" rx="7" fill="#F4D9E4"/>
    <rect class="pil" x="16" y="-104" width="14" height="26" rx="7" fill="#fff"/>
  </g>`,
  biaya: `<rect x="-32" y="-92" width="44" height="24" rx="5" fill="#fff"/>
    <line x1="-24" y1="-80" x2="4" y2="-80" stroke="#C9D9D5" stroke-width="3" stroke-linecap="round"/>
    <g class="koin">
      <circle cx="20" cy="-104" r="13" fill="#F5C45A"/>
      <text x="20" y="-99" text-anchor="middle" style="fill:#7A5410;font-size:12px">Rp</text>
    </g>`,
  fasilitas: `<rect x="-5" y="-116" width="10" height="32" rx="2" fill="#fff"/>
    <rect x="-16" y="-105" width="32" height="10" rx="2" fill="#fff"/>
    <g>
      <rect class="lampu" x="-34" y="-76" width="10" height="10" rx="2" fill="#FBE3A0"/>
      <rect class="lampu" x="-5" y="-76" width="10" height="10" rx="2" fill="#FBE3A0"/>
      <rect class="lampu" x="24" y="-76" width="10" height="10" rx="2" fill="#FBE3A0"/>
    </g>`,
};

const LABEL_SINGKAT = {
  pendaftaran: 'Daftar',
  jadwal: 'Jadwal',
  obat: 'Obat',
  biaya: 'Biaya',
  fasilitas: 'Faskes',
};

export function gambarLoket(l) {
  const label = LABEL_SINGKAT[l.id] || l.nama.split(' ')[0];
  return `<g class="stasiun" id="loket-${l.id}" transform="translate(${l.x},250)">
    <g class="loket">
      <rect class="dinding" x="-72" y="-160" width="144" height="160" rx="12"/>
      <rect x="-72" y="-160" width="144" height="34" rx="12" fill="${l.warna}"/>
      <text x="0" y="-137" text-anchor="middle">${label}</text>
      <g>${ISI[l.id]}</g>
      <rect class="pintu" x="-21" y="-58" width="42" height="58" rx="8"/>
    </g></g>`;
}
