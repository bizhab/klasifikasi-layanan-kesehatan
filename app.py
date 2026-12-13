"""
Aplikasi klasifikasi pertanyaan layanan kesehatan (Projek Final NLP, Kelompok 2).
Memakai model ASLI hasil notebook Kaggle:
  - model_klasifikasi_kesehatan.joblib  (TF-IDF, Naive Bayes, SVM, Logistic Regression, scaler Word2Vec, kamus slang)
  - word2vec_kesehatan.model            (Word2Vec skip-gram 100 dimensi)

Jalankan:  streamlit run app.py
"""
import re
from functools import lru_cache
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
import streamlit as st
from gensim.models import Word2Vec
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory

MODEL_DIR = Path(__file__).parent / "model"

st.set_page_config(page_title="Lima Loket - Klasifikasi Layanan Kesehatan", page_icon="🎫", layout="centered")


# ---------------------------------------------------------------
# 1. Muat model & komponen preprocessing (sekali saja, lalu di-cache)
# ---------------------------------------------------------------
@st.cache_resource(show_spinner="Memuat model...")
def muat_semua():
    artefak = joblib.load(MODEL_DIR / "model_klasifikasi_kesehatan.joblib")
    w2v = Word2Vec.load(str(MODEL_DIR / "word2vec_kesehatan.model"))

    stemmer = StemmerFactory().create_stemmer()
    stopwords = set(StopWordRemoverFactory().get_stop_words())
    kata_negasi = {"tidak", "bukan", "belum", "jangan", "tanpa"}
    stopwords = (stopwords - kata_negasi) | {"nya", "sih", "deh", "dong", "kok", "tu", "tuh"}

    @lru_cache(maxsize=None)
    def cached_stem(kata):
        return stemmer.stem(kata)

    return artefak, w2v, stopwords, cached_stem


try:
    artefak, w2v_model, stopwords, cached_stem = muat_semua()
except FileNotFoundError:
    st.error(
        "File model tidak ditemukan. Salin `model_klasifikasi_kesehatan.joblib` dan "
        "`word2vec_kesehatan.model` dari Kaggle (/kaggle/working) ke folder `model/`."
    )
    st.stop()

slang_dict = artefak["slang_dict"]
tfidf_vec = artefak["tfidf_vectorizer"]
w2v_scaler = artefak["w2v_scaler"]
lr_tfidf = artefak["model_lr_tfidf"]
svm_tfidf = artefak["model_svm_tfidf"]
nb_tfidf = artefak["model_nb_tfidf"]
lr_w2v = artefak["model_lr_w2v"]


# ---------------------------------------------------------------
# 2. Fungsi yang SAMA PERSIS dengan notebook
# ---------------------------------------------------------------
def clean_and_tokenize(text):
    text = str(text).lower()
    text = re.sub(r"http\S+|www\S+|<.*?>", " ", text)
    text = re.sub(r"\b([a-z]+)2\b", r"\1", text)
    text = re.sub(r"[^a-z\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    tokens = text.split()
    tokens = " ".join([slang_dict.get(t, t) for t in tokens]).split()
    tokens = [t for t in tokens if t not in stopwords and len(t) > 1]
    return [cached_stem(t) for t in tokens]


def get_doc_embedding(tokens, model):
    vektor = [model.wv[w] for w in tokens if w in model.wv]
    if not vektor:
        return np.zeros(model.vector_size)
    return np.mean(vektor, axis=0)


# ---------------------------------------------------------------
# 3. Tampilan
# ---------------------------------------------------------------
st.title("🎫 Lima Loket")
st.write(
    "Ketik pertanyaan layanan kesehatan, lalu model hasil projek final NLP akan "
    "mengantarnya ke salah satu dari lima loket."
)

CONTOH = [
    "jadwal praktek dokter anak hari sabtu jam berapa?",
    "kapan jadwal tebus resep obat kronis bpjs di apotek",
    "iuran bpjs dibayar tanggal berapa setiap bulan?",
    "mau daftar online tapi kode verifikasi tidak masuk",
    "jam besuk ruang rawat inap kapan?",
]

if "teks" not in st.session_state:
    st.session_state.teks = ""

st.caption("Coba contoh cepat:")
kolom = st.columns(len(CONTOH))
for i, contoh in enumerate(CONTOH):
    if kolom[i].button(f"Contoh {i + 1}", use_container_width=True, help=contoh):
        st.session_state.teks = contoh

kalimat = st.text_area("Pertanyaan kamu", key="teks", height=100,
                       placeholder="Contoh: jadwal praktek dokter anak hari sabtu jam berapa?")
prediksi = st.button("Prediksi kategori", type="primary")

if prediksi:
    kalimat = kalimat.strip()
    if not kalimat:
        st.warning("Silakan masukkan teks pertanyaan terlebih dahulu.")
        st.stop()

    tokens = clean_and_tokenize(kalimat)
    clean_str = " ".join(tokens)

    if not tokens:
        st.warning("Setelah dibersihkan, tidak ada kata yang tersisa. Coba kalimat yang lebih lengkap.")
        st.stop()

    # Ekstraksi fitur (sama seperti notebook)
    vec_tfidf = tfidf_vec.transform([clean_str])
    vec_w2v = w2v_scaler.transform([get_doc_embedding(tokens, w2v_model)])

    # Prediksi semua model
    pred_lr = lr_tfidf.predict(vec_tfidf)[0]
    proba = lr_tfidf.predict_proba(vec_tfidf)[0]

    st.subheader("Hasil")
    st.success(f"Diantar ke loket: **{pred_lr}**")

    df_proba = (
        pd.DataFrame({"Kategori": lr_tfidf.classes_, "Probabilitas (%)": (proba * 100).round(2)})
        .sort_values("Probabilitas (%)", ascending=False)
        .reset_index(drop=True)
    )
    st.bar_chart(df_proba.set_index("Kategori"), horizontal=True)
    st.dataframe(df_proba, hide_index=True, use_container_width=True)

    st.subheader("Perbandingan model lain")
    st.table(
        pd.DataFrame(
            {
                "Model": [
                    "Logistic Regression + TF-IDF (utama)",
                    "SVM + TF-IDF",
                    "Naive Bayes + TF-IDF",
                    "Logistic Regression + Word2Vec",
                ],
                "Prediksi": [
                    pred_lr,
                    svm_tfidf.predict(vec_tfidf)[0],
                    nb_tfidf.predict(vec_tfidf)[0],
                    lr_w2v.predict(vec_w2v)[0],
                ],
            }
        )
    )

    with st.expander("Lihat proses pembersihan teks"):
        st.write("**Teks asli:**", kalimat)
        st.write("**Hasil cleaning:**", clean_str)
        st.write("**Token:**", tokens)

st.caption("Muh. Habib Fahrezy, Kelompok 2, UIN Alauddin Makassar. Akurasi uji: LR + TF-IDF 81,1%.")
