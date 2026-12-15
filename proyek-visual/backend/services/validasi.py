"""Validasi input teks agar masukan acak atau di luar kosakata ditangani sebelum klasifikasi."""
import re
from collections import Counter

from backend.config import VALIDASI_AMBANG

_VOKAL = set("aiueo")


def _cek_acak(teks: str) -> bool:
    """Mendeteksi pola ketikan acak, simbol saja, atau pengulangan karakter ekstrem."""
    tanpa_spasi = re.sub(r"\s+", "", teks.lower())
    huruf = re.findall(r"[a-z]", tanpa_spasi)
    if not huruf:
        return True

    # Menangkap pengulangan huruf/karakter beruntun seperti 'aaaaaaaa' atau '!!!!!!'.
    maks_ulang = VALIDASI_AMBANG["ulang_beruntun_maks"]
    if re.search(rf"(.)\1{{{maks_ulang},}}", tanpa_spasi):
        return True

    # Menangkap satu karakter yang mendominasi lebih dari 60% isi teks.
    if len(tanpa_spasi) >= VALIDASI_AMBANG["min_panjang_cek_dominasi"]:
        terbanyak = Counter(tanpa_spasi).most_common(1)[0][1]
        if terbanyak / len(tanpa_spasi) > VALIDASI_AMBANG["dominasi_karakter_maks"]:
            return True

    # Teks Bahasa Indonesia umumnya memiliki rasio vokal antara 20% sampai 70%.
    rasio_vokal = sum(1 for c in huruf if c in _VOKAL) / len(huruf)
    if not (VALIDASI_AMBANG["rasio_vokal_min"] <= rasio_vokal <= VALIDASI_AMBANG["rasio_vokal_maks"]):
        return True

    # Kata panjang (>5 huruf) tanpa vokal, konsonan beruntun ekstrem, atau deret vokal ganda menandakan ketikan acak.
    batas_kata = VALIDASI_AMBANG["min_huruf_tanpa_vokal"]
    batas_konsonan = VALIDASI_AMBANG["konsonan_beruntun_maks"]
    for kata in re.findall(r"[a-z]+", teks.lower()):
        if len(kata) > batas_kata and not any(c in _VOKAL for c in kata):
            return True
        if re.search(rf"[^aiueo]{{{batas_konsonan + 1},}}", kata):
            return True
        if len(re.findall(r"[aiueo]{3,}", kata)) >= 2 or re.search(r"[aiueo]{4,}", kata):
            return True
        if any(pola in kata for pola in ("qwerty", "asdfg", "zxcvb")):
            return True

    return False


def validasi_teks(teks: str, tokens: list[str], vocab: dict[str, int] | None = None) -> tuple[bool, str | None]:
    """Mengembalikan (valid, alasan) tanpa pernah memakai confidence rendah sebagai penentu."""
    if _cek_acak(teks):
        return False, "tidak_bermakna"

    # Pemeriksaan kosakata hanya dipakai pipeline TF-IDF lama; IndoBERT memakai subword.
    kenal = sum(1 for token in tokens if token in vocab) if vocab is not None else len(tokens)
    if not kenal:
        return False, "tidak_dikenali"

    return True, None
