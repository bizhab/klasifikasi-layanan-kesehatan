"""Memuat model IndoBERT lokal sekali saat aplikasi dinyalakan."""
from dataclasses import dataclass
from typing import Any

from backend.config import DEFAULT_SLANG_DICT, INDOBERT_DIR, LABEL_ENCODER_PATH


@dataclass
class ModelRegistry:
    """Menyimpan artefak model dan status kesiapannya di memori aplikasi."""
    tersedia: bool = False
    pesan_error: str = ""
    artefak: dict[str, Any] | None = None
    model: Any = None
    tokenizer: Any = None
    label_encoder: Any = None
    w2v_model: Any = None
    slang_dict: dict[str, str] | None = None


registry = ModelRegistry(slang_dict=DEFAULT_SLANG_DICT)


def load_models() -> ModelRegistry:
    """Memuat bobot IndoBERT dan encoder label dari folder model/ secara lokal."""
    if not INDOBERT_DIR.exists() or not LABEL_ENCODER_PATH.exists():
        registry.tersedia = False
        registry.pesan_error = (
            "Model IndoBERT atau label encoder tidak ditemukan. Pastikan "
            "model/model_indobert_kesehatan dan model/label_encoder_kesehatan.joblib tersedia."
        )
        registry.slang_dict = DEFAULT_SLANG_DICT
        return registry

    try:
        import joblib
        import torch
        from transformers import AutoModelForSequenceClassification, AutoTokenizer

        registry.tokenizer = AutoTokenizer.from_pretrained(str(INDOBERT_DIR), local_files_only=True)
        registry.model = AutoModelForSequenceClassification.from_pretrained(
            str(INDOBERT_DIR), local_files_only=True
        )
        registry.model.to(torch.device("cpu"))
        registry.model.eval()
        registry.label_encoder = joblib.load(LABEL_ENCODER_PATH)
        registry.tersedia = True
        registry.pesan_error = ""
    except Exception as exc:  # Menjaga server tetap menyala sambil melaporkan galat pemuatan.
        registry.tersedia = False
        registry.pesan_error = f"Gagal memuat IndoBERT. Periksa dependensi dan berkas model: {exc}"

    registry.slang_dict = DEFAULT_SLANG_DICT
    return registry
