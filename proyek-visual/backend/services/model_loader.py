"""Pemuat model asli (.joblib dan Word2Vec) agar hanya dimuat sekali saat server menyala."""
from dataclasses import dataclass
from typing import Any

import joblib
from gensim.models import Word2Vec

from backend.config import DEFAULT_SLANG_DICT, JOBLIB_PATH, W2V_PATH


@dataclass
class ModelRegistry:
    """Menyimpan artefak model dan status kesiapannya di memori aplikasi."""
    tersedia: bool = False
    pesan_error: str = ""
    artefak: dict[str, Any] | None = None
    w2v_model: Word2Vec | None = None
    slang_dict: dict[str, str] | None = None


registry = ModelRegistry(slang_dict=DEFAULT_SLANG_DICT)


def load_models() -> ModelRegistry:
    """Memuat berkas joblib dan Word2Vec sekali saat startup untuk mencegah beban ulang per request."""
    if not JOBLIB_PATH.exists() or not W2V_PATH.exists():
        registry.tersedia = False
        registry.pesan_error = (
            "Berkas model belum ditemukan di folder model/. Salin "
            "model_klasifikasi_kesehatan.joblib dan word2vec_kesehatan.model terlebih dahulu."
        )
        registry.slang_dict = DEFAULT_SLANG_DICT
        return registry

    try:
        registry.artefak = joblib.load(JOBLIB_PATH)
        registry.w2v_model = Word2Vec.load(str(W2V_PATH))
        registry.slang_dict = registry.artefak.get("slang_dict", DEFAULT_SLANG_DICT)
        registry.tersedia = True
        registry.pesan_error = ""
    except Exception as exc:  # Menjaga server tetap menyala sambil melaporkan galat pemuatan.
        registry.tersedia = False
        registry.pesan_error = f"Gagal memuat model asli: {exc}"
        registry.slang_dict = DEFAULT_SLANG_DICT

    return registry
