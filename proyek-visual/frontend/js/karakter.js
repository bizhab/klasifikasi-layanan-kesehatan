// Semua gambar SVG: latar, pasien, dan kelima loket. Satu fungsi satu gambar.
import { LEBAR } from './config.js';

export function gambarLatar() {
  return `<rect width="${LEBAR}" height="300" fill="#E4F1F3"/>
    <circle cx="965" cy="50" r="26" fill="#FBE3A0" class="o"/>
    <g class="awan"><ellipse cx="170" cy="62" rx="46" ry="14" fill="#fff"/><ellipse cx="200" cy="50" rx="30" ry="14" fill="#fff"/></g>
    <g class="awan lambat"><ellipse cx="640" cy="40" rx="40" ry="12" fill="#fff"/><ellipse cx="668" cy="30" rx="26" ry="12" fill="#fff"/></g>
    <path d="M0 232 q130 -45 260 -10 t260 0 t260 -6 t280 4 V270 H0z" fill="#CFE6DC"/>
    <rect y="262" width="${LEBAR}" height="38" fill="#B9D7C7"/>
    <rect y="252" width="${LEBAR}" height="12" fill="#EFE9D8"/>
    <g transform="translate(46,254)"><rect class="o" x="-7" y="-64" width="14" height="64" fill="#8A5E3B"/>
      <circle class="o" cy="-84" r="34" fill="#7FB89A"/></g>
    <g transform="translate(150,256)"><rect class="o" x="-34" y="-30" width="68" height="9" rx="4" fill="#E9C58A"/>
      <path class="o" d="M-28 -21 v21 M28 -21 v21" fill="none"/></g>`;
}

export function gambarPasien() {
  const kulit = '#F6CFA8', baju = '#F2A93B', celana = '#34506B';
  const kaki = (k, w) => `<g class="kaki ${k}"><rect class="o" x="-6" y="-46" width="12" height="42" rx="6" fill="${w}"/>
    <ellipse class="o" cx="4" cy="-4" rx="11" ry="5.5" fill="#2A3B3A"/></g>`;
  const lengan = k => `<g class="lengan ${k}"><rect class="o" x="-5" y="-88" width="10" height="38" rx="5" fill="#E0902A"/>
    <circle class="o" cy="-48" r="6" fill="${kulit}"/></g>`;
  return `<g id="pasien">
    <ellipse class="bayangan" cx="2" cy="0" rx="26" ry="6"/>
    <g class="hadap"><g class="badan">
      ${kaki('b', '#2A4059')}${kaki('a', celana)}
      <g class="tubuh">
        ${lengan('b')}
        <rect class="o" x="-16" y="-94" width="32" height="54" rx="14" fill="${baju}"/>
        <g class="kepala">
          <circle class="o" cx="2" cy="-110" r="17" fill="${kulit}"/>
          <path class="o" d="M-15 -112 q1 -20 19 -18 q13 2 14 15 q-9 -8 -19 -6 q-8 1 -14 9z" fill="#3A2A22"/>
          <ellipse class="mata" cx="10" cy="-109" rx="2.4" ry="3.2" fill="#24403F"/>
          <path d="M7 -100 q4 4 9 0" fill="none" stroke="#24403F" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="15" cy="-103" r="3" fill="#F4A6A0" opacity=".7"/>
        </g>
        ${lengan('a')}
      </g>
    </g></g>
    <g class="gelembung"><ellipse class="o" cx="34" cy="-150" rx="24" ry="14" fill="#fff"/>
      <circle cx="24" cy="-150" r="3" fill="#24403F"/><circle cx="34" cy="-150" r="3" fill="#24403F"/><circle cx="44" cy="-150" r="3" fill="#24403F"/></g>
    <text class="tanya" x="2" y="-142" text-anchor="middle">?</text>
    <g class="gelembung-bicara">
      <foreignObject x="-74" y="-220" width="196" height="68">
        <div xmlns="http://www.w3.org/1999/xhtml" class="balon-teks"></div>
      </foreignObject>
    </g>
  </g>`;
}

// Petugas di jendela loket (kepala + bahu) dan alat peraga tiap loket.
const petugas = jas => `<g class="petugas"><circle class="o" cx="-30" cy="-90" r="10" fill="#F6CFA8"/>
  <path class="o" d="M-39 -93 q2 -12 12 -9 q8 2 8 9 q-8 -5 -20 0z" fill="#3A2A22"/>
  <path class="o" d="M-50 -64 q0 -16 20 -16 q20 0 20 16z" fill="${jas}"/></g>`;

const PERAGA = {
  pendaftaran: petugas('#CFE9E5') + `<rect class="o" x="-8" y="-102" width="20" height="26" rx="3" fill="#fff"/>
    <path class="centang" d="M-3 -88 l5 6 l9 -11" fill="none" stroke="#2F7F79" stroke-width="3.5" stroke-linecap="round"/>`,
  jadwal: petugas('#fff') + `<circle class="o" cx="2" cy="-92" r="13" fill="#fff"/>
    <line class="jarum" x1="2" y1="-92" x2="2" y2="-102" stroke="#4A6FA5" stroke-width="3" stroke-linecap="round"/>`,
  obat: petugas('#fff') + `<g><rect class="o pil" x="-8" y="-86" width="9" height="20" rx="4.5" fill="#F4D9E4"/>
    <rect class="o pil" x="4" y="-86" width="9" height="20" rx="4.5" fill="#fff"/><rect class="o pil" x="-20" y="-86" width="9" height="20" rx="4.5" fill="#CBB8E8"/></g>`,
  biaya: petugas('#F7E2C0') + `<rect class="o" x="-12" y="-80" width="26" height="14" rx="3" fill="#fff"/>
    <g class="koin"><circle class="o" cx="2" cy="-98" r="9" fill="#F5C45A"/><text x="2" y="-94.5" text-anchor="middle" style="font:800 9px sans-serif;fill:#7A5410">Rp</text></g>`,
  fasilitas: petugas('#fff') + `<g class="plus"><rect class="o" x="-3" y="-104" width="10" height="30" rx="2" fill="#D9606F"/>
    <rect class="o" x="-13" y="-94" width="30" height="10" rx="2" fill="#D9606F"/></g>
    <g><rect class="lampu" x="-52" y="-44" width="10" height="12" fill="#FBE3A0"/><rect class="lampu" x="-34" y="-44" width="10" height="12" fill="#FBE3A0"/><rect class="lampu" x="-16" y="-44" width="10" height="12" fill="#FBE3A0"/></g>`,
};

export function gambarLoket(l) {
  const kelopak = 'q-9.75 14 -19.5 0 '.repeat(8);
  return `<g class="stasiun" id="loket-${l.id}" transform="translate(${l.x},262)"><g class="loket">
    <rect class="o" x="-70" y="-150" width="140" height="150" rx="10" fill="#fff"/>
    <rect class="o" x="-54" y="-114" width="70" height="52" rx="6" fill="#DFF1F4"/>
    ${PERAGA[l.id]}
    <rect class="o" x="-58" y="-66" width="78" height="7" rx="3" fill="${l.warna}"/>
    <rect x="22" y="-72" width="36" height="72" rx="4" fill="#24403F"/>
    <g class="pintu"><rect class="o" x="22" y="-72" width="36" height="72" rx="4" fill="#9A6B45"/><circle cx="51" cy="-34" r="3" fill="#F5C45A"/></g>
    <path class="o" d="M-78 -150 H78 V-124 ${kelopak}Z" fill="${l.warna}"/>
    <text class="papan" x="0" y="-132" text-anchor="middle">${l.singkat}</text>
  </g></g>`;
}
