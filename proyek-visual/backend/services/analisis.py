"""Analisis pertanyaan menggunakan tokenizer dan model IndoBERT lokal."""
from typing import Any

import torch

from backend.config import DEFAULT_SLANG_DICT
from backend.services.model_loader import ModelRegistry
from backend.services.preprocessing import preprocess_with_steps
from backend.services.validasi import validasi_teks


def analisis(teks: str, reg: ModelRegistry) -> dict[str, Any]:
    """Menjalankan validasi, tokenisasi IndoBERT, dan klasifikasi untuk satu pertanyaan."""
    if not reg.tersedia or reg.model is None or reg.tokenizer is None or reg.label_encoder is None:
        raise RuntimeError(reg.pesan_error or "Model belum siap.")

    prep = preprocess_with_steps(teks, DEFAULT_SLANG_DICT)
    tokens = prep["tokens"]
    valid, alasan = validasi_teks(teks, tokens)
    if not valid:
        return {
            **prep,
            "valid": False,
            "alasan": alasan,
            "prediksi_utama": None,
            "probabilitas": [],
            "pembanding": [],
            "vektor": None,
            "klasifikasi": None,
        }

    encoded = reg.tokenizer(teks, return_tensors="pt", truncation=True, max_length=512)
    with torch.inference_mode():
        logits = reg.model(**encoded).logits[0]
        skor = torch.softmax(logits, dim=-1).cpu().tolist()

    kelas = [str(label) for label in reg.label_encoder.classes_]
    if len(kelas) != len(skor):
        raise RuntimeError("Jumlah label encoder tidak sama dengan jumlah kelas pada model IndoBERT.")
    prediksi_id = max(range(len(skor)), key=skor.__getitem__)
    prediksi = kelas[prediksi_id]
    probabilitas_dict = {label: round(float(prob), 4) for label, prob in zip(kelas, skor)}
    probabilitas_list = sorted(
        [{"kategori": label, "probabilitas": round(float(prob) * 100, 2)} for label, prob in zip(kelas, skor)],
        key=lambda item: item["probabilitas"],
        reverse=True,
    )
    token_ids = encoded["input_ids"][0].tolist()

    return {
        **prep,
        "valid": True,
        "alasan": None,
        "prediksi_utama": prediksi,
        "probabilitas": probabilitas_list,
        "pembanding": [{"model": "IndoBERT", "prediksi": prediksi, "utama": True}],
        "vektor": {
            "jumlah_fitur": int(reg.tokenizer.vocab_size),
            "fitur_aktif": len(token_ids),
            "istilah_teratas": [],
            "metode": "Tokenisasi IndoBERT",
        },
        "klasifikasi": {
            "model": "IndoBERT",
            "kategori": prediksi,
            "probabilitas": probabilitas_dict,
        },
    }
