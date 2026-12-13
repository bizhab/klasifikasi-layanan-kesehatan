"""Layanan inferensi menggunakan artefak model asli hasil notebook Kaggle."""
from backend.services.model_loader import ModelRegistry
from backend.services.preprocessing import clean_and_tokenize, get_doc_embedding


def predict_question(teks: str, reg: ModelRegistry) -> dict:
    """Menjalankan preprocessing dan seluruh model pembanding tanpa melatih ulang atau memodifikasi bobot."""
    if not reg.tersedia or reg.artefak is None or reg.w2v_model is None:
        raise RuntimeError(reg.pesan_error or "Model belum siap.")

    slang_dict = reg.artefak["slang_dict"]
    tokens = clean_and_tokenize(teks, slang_dict)
    if not tokens:
        raise ValueError(
            "Setelah proses pembersihan teks, tidak ada kata kunci yang tersisa. "
            "Coba tulis pertanyaan yang lebih lengkap."
        )

    clean_str = " ".join(tokens)
    artefak = reg.artefak
    vec_tfidf = artefak["tfidf_vectorizer"].transform([clean_str])
    vec_w2v = artefak["w2v_scaler"].transform([get_doc_embedding(tokens, reg.w2v_model)])

    lr_tfidf = artefak["model_lr_tfidf"]
    pred_lr = str(lr_tfidf.predict(vec_tfidf)[0])
    proba = lr_tfidf.predict_proba(vec_tfidf)[0]

    probabilitas = sorted(
        [
            {"kategori": str(kelas), "probabilitas": round(float(skor) * 100, 2)}
            for kelas, skor in zip(lr_tfidf.classes_, proba)
        ],
        key=lambda item: item["probabilitas"],
        reverse=True,
    )

    pembanding = [
        {"model": "Logistic Regression + TF-IDF (utama)", "prediksi": pred_lr, "utama": True},
        {"model": "SVM + TF-IDF", "prediksi": str(artefak["model_svm_tfidf"].predict(vec_tfidf)[0]), "utama": False},
        {"model": "Naive Bayes + TF-IDF", "prediksi": str(artefak["model_nb_tfidf"].predict(vec_tfidf)[0]), "utama": False},
        {"model": "Logistic Regression + Word2Vec", "prediksi": str(artefak["model_lr_w2v"].predict(vec_w2v)[0]), "utama": False},
    ]

    return {
        "teks_asli": teks,
        "clean_text": clean_str,
        "tokens": tokens,
        "prediksi_utama": pred_lr,
        "probabilitas": probabilitas,
        "pembanding": pembanding,
    }
