"""Layanan analitik untuk membaca statistik JSON notebook dan menghitung PCA Word2Vec."""
import json
from typing import Any

import numpy as np
from sklearn.decomposition import PCA

from backend.config import DATA_DIR, KATA_TARGET_PCA
from backend.services.model_loader import ModelRegistry


def read_json_data(filename: str) -> dict[str, Any]:
    """Membaca berkas JSON statistik hasil ekstraksi notebook dari folder data/."""
    target = DATA_DIR / filename
    with target.open("r", encoding="utf-8") as berkas:
        return json.load(berkas)


def compute_word2vec_pca(reg: ModelRegistry) -> dict[str, Any]:
    """Menghitung proyeksi PCA 2 komponen langsung dari model Word2Vec asli tanpa koordinat buatan."""
    if not reg.tersedia or reg.w2v_model is None:
        return {
            "tersedia": False,
            "pesan": reg.pesan_error or "Model Word2Vec belum dimuat sehingga peta PCA belum dapat dihitung.",
            "variansi_dijelaskan": [],
            "titik": [],
        }

    kata_valid = [k for k in KATA_TARGET_PCA if k in reg.w2v_model.wv]
    if len(kata_valid) < 2:
        return {
            "tersedia": False,
            "pesan": "Kosakata target tidak mencukupi pada model Word2Vec.",
            "variansi_dijelaskan": [],
            "titik": [],
        }

    vektor = np.array([reg.w2v_model.wv[k] for k in kata_valid])
    pca = PCA(n_components=2, random_state=42)
    koordinat = pca.fit_transform(vektor)

    titik = [
        {"kata": kata, "x": round(float(koordinat[i, 0]), 4), "y": round(float(koordinat[i, 1]), 4)}
        for i, kata in enumerate(kata_valid)
    ]
    variansi = [round(float(v) * 100, 2) for v in pca.explained_variance_ratio_]

    return {
        "tersedia": True,
        "pesan": "Dihitung langsung dari vektor Word2Vec 100 dimensi menggunakan PCA 2 komponen.",
        "variansi_dijelaskan": variansi,
        "titik": titik,
    }
