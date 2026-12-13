"""Layanan analisis terpadu sebagai satu sumber kebenaran untuk /api/predict dan /api/preprocess."""
from typing import Any

from backend.services.model_loader import ModelRegistry
from backend.services.preprocessing import get_doc_embedding, preprocess_with_steps
from backend.services.validasi import validasi_teks


def _ekstrak_fitur_atas(vec_tfidf: Any, tfidf_vec: Any, batas: int = 8) -> dict[str, Any]:
    """Mengambil bobot fitur aktif TF-IDF terbesar untuk ditampilkan pada tahap vektorisasi."""
    nama_fitur = tfidf_vec.get_feature_names_out()
    _, cols = vec_tfidf.nonzero()
    nilai = vec_tfidf.data
    pasangan = sorted(
        ({"kata": str(nama_fitur[c]), "bobot": round(float(v), 4)} for c, v in zip(cols, nilai)),
        key=lambda item: item["bobot"],
        reverse=True,
    )
    return {
        "jumlah_fitur": int(len(tfidf_vec.vocabulary_)),
        "fitur_aktif": int(vec_tfidf.nnz),
        "istilah_teratas": pasangan[:batas],
    }


def analisis(teks: str, reg: ModelRegistry) -> dict[str, Any]:
    """Menjalankan preprocessing, validasi input, vektorisasi, dan prediksi secara konsisten."""
    if not reg.tersedia or reg.artefak is None or reg.w2v_model is None:
        raise RuntimeError(reg.pesan_error or "Model belum siap.")

    artefak = reg.artefak
    prep = preprocess_with_steps(teks, artefak["slang_dict"])
    tokens = prep["tokens"]
    clean_str = prep["clean_text"]
    tfidf_vec = artefak["tfidf_vectorizer"]

    valid, alasan = validasi_teks(teks, tokens, tfidf_vec.vocabulary_)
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

    vec_tfidf = tfidf_vec.transform([clean_str])
    vec_w2v = artefak["w2v_scaler"].transform([get_doc_embedding(tokens, reg.w2v_model)])

    lr_tfidf = artefak["model_lr_tfidf"]
    pred_lr = str(lr_tfidf.predict(vec_tfidf)[0])
    proba = lr_tfidf.predict_proba(vec_tfidf)[0]

    probabilitas_list = sorted(
        [{"kategori": str(k), "probabilitas": round(float(s) * 100, 2)} for k, s in zip(lr_tfidf.classes_, proba)],
        key=lambda item: item["probabilitas"],
        reverse=True,
    )
    probabilitas_dict = {str(k): round(float(s), 4) for k, s in zip(lr_tfidf.classes_, proba)}

    pembanding = [
        {"model": "Logistic Regression + TF-IDF (utama)", "prediksi": pred_lr, "utama": True},
        {"model": "SVM + TF-IDF", "prediksi": str(artefak["model_svm_tfidf"].predict(vec_tfidf)[0]), "utama": False},
        {"model": "Naive Bayes + TF-IDF", "prediksi": str(artefak["model_nb_tfidf"].predict(vec_tfidf)[0]), "utama": False},
        {"model": "Logistic Regression + Word2Vec", "prediksi": str(artefak["model_lr_w2v"].predict(vec_w2v)[0]), "utama": False},
    ]

    return {
        **prep,
        "valid": True,
        "alasan": None,
        "prediksi_utama": pred_lr,
        "probabilitas": probabilitas_list,
        "pembanding": pembanding,
        "vektor": _ekstrak_fitur_atas(vec_tfidf, tfidf_vec),
        "klasifikasi": {
            "model": "Logistic Regression + TF-IDF",
            "kategori": pred_lr,
            "probabilitas": probabilitas_dict,
        },
    }
