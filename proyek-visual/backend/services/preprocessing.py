"""Fungsi preprocessing teks Bahasa Indonesia yang identik dengan notebook dan app.py."""
import re
from functools import lru_cache
from typing import Any

import numpy as np
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory

# Inisialisasi stemmer dan stopword Sastrawi sekali saja karena pembuatannya mahal.
_stemmer = StemmerFactory().create_stemmer()
_stopwords_dasar = set(StopWordRemoverFactory().get_stop_words())
_KATA_NEGASI = {"tidak", "bukan", "belum", "jangan", "tanpa"}
STOPWORDS = (_stopwords_dasar - _KATA_NEGASI) | {"nya", "sih", "deh", "dong", "kok", "tu", "tuh"}


@lru_cache(maxsize=None)
def cached_stem(kata: str) -> str:
    """Melakukan stemming Sastrawi dengan cache memori agar proses berulang jauh lebih cepat."""
    return _stemmer.stem(kata)


def clean_and_tokenize(text: str, slang_dict: dict[str, str]) -> list[str]:
    """Membersihkan teks dan mengubahnya menjadi daftar token stem persis seperti di notebook."""
    text = str(text).lower()
    text = re.sub(r"http\S+|www\S+|<.*?>", " ", text)
    text = re.sub(r"\b([a-z]+)2\b", r"\1", text)
    text = re.sub(r"[^a-z\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    tokens = text.split()
    tokens = " ".join([slang_dict.get(t, t) for t in tokens]).split()
    tokens = [t for t in tokens if t not in STOPWORDS and len(t) > 1]
    return [cached_stem(t) for t in tokens]


def get_doc_embedding(tokens: list[str], model: Any) -> np.ndarray:
    """Menghitung vektor rata-rata Word2Vec untuk satu kalimat agar bisa dipakai model klasifikasi."""
    vektor = [model.wv[w] for w in tokens if w in model.wv]
    if not vektor:
        return np.zeros(model.vector_size)
    return np.mean(vektor, axis=0)


def preprocess_with_steps(text: str, slang_dict: dict[str, str]) -> dict[str, Any]:
    """Menjalankan 7 tahap preprocessing secara berurutan dan menyimpan hasil tiap tahap untuk UI."""
    s1 = str(text).lower()
    s2 = re.sub(r"http\S+|www\S+|<.*?>", " ", s1)
    s3 = re.sub(r"\b([a-z]+)2\b", r"\1", s2)
    s4 = re.sub(r"\s+", " ", re.sub(r"[^a-z\s]", " ", s3)).strip()

    tokens_awal = s4.split()
    tokens_slang = " ".join([slang_dict.get(t, t) for t in tokens_awal]).split()
    tokens_stop = [t for t in tokens_slang if t not in STOPWORDS and len(t) > 1]
    tokens_stem = [cached_stem(t) for t in tokens_stop]

    tahapan = [
        {"nomor": 1, "nama": "Case Folding", "penjelasan": "Semua huruf diubah ke huruf kecil agar seragam.", "hasil": s1},
        {"nomor": 2, "nama": "Hapus URL & HTML", "penjelasan": "Tautan web dan tag HTML dibuang karena tidak membawa topik layanan.", "hasil": re.sub(r"\s+", " ", s2).strip()},
        {"nomor": 3, "nama": "Normalisasi Angka Ulang", "penjelasan": "Kata berakhiran '2' seperti 'bisa2' atau 'tiba2' diubah sebelum angka dihapus.", "hasil": re.sub(r"\s+", " ", s3).strip()},
        {"nomor": 4, "nama": "Hapus Non-Huruf", "penjelasan": "Angka, tanda baca, dan spasi ganda dibersihkan agar tersisa huruf alfabet.", "hasil": s4},
        {"nomor": 5, "nama": "Normalisasi Slang", "penjelasan": "Singkatan seperti 'gk', 'rs', atau 'dr' diubah ke kata baku lewat slang_dict.", "hasil": " ".join(tokens_slang)},
        {"nomor": 6, "nama": "Hapus Stopword", "penjelasan": "Kata sambung umum dibuang, sementara kata negasi (tidak/bukan/belum/jangan/tanpa) dipertahankan.", "hasil": " ".join(tokens_stop)},
        {"nomor": 7, "nama": "Stemming Sastrawi", "penjelasan": "Imbuhan dihapus menjadi kata dasar agar varian kata bertemu di fitur yang sama.", "hasil": " ".join(tokens_stem)},
    ]

    return {
        "teks_asli": text,
        "clean_text": " ".join(tokens_stem),
        "tokens": tokens_stem,
        "tahapan": tahapan,
    }
