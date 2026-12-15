"""Konfigurasi path, daftar kelas layanan, dan konstanta global aplikasi."""
from pathlib import Path

# Menentukan direktori akar proyek agar path tetap konsisten dari mana pun server dijalankan.
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "model"
DATA_DIR = BASE_DIR / "data"
FRONTEND_DIR = BASE_DIR / "frontend"

INDOBERT_DIR = MODEL_DIR / "model_indobert_kesehatan"
LABEL_ENCODER_PATH = MODEL_DIR / "label_encoder_kesehatan.joblib"

# Urutan nama kelas sesuai confusion matrix pada notebook asli.
KATEGORI_LAYANAN = [
    "Biaya Pengobatan",
    "Fasilitas Kesehatan",
    "Informasi Obat",
    "Jadwal Dokter",
    "Pendaftaran Pasien",
]

# Lima kalimat contoh cepat yang identik dengan app.py untuk uji konsistensi prediksi.
CONTOH_PERTANYAAN = [
    "jadwal praktek dokter anak hari sabtu jam berapa?",
    "kapan jadwal tebus resep obat kronis bpjs di apotek",
    "iuran bpjs dibayar tanggal berapa setiap bulan?",
    "mau daftar online tapi kode verifikasi tidak masuk",
    "jam besuk ruang rawat inap kapan?",
]

# Daftar kata kunci untuk proyeksi PCA 2 komponen dari model Word2Vec asli.
KATA_TARGET_PCA = [
    "dokter", "jadwal", "praktek", "obat", "resep", "apotek",
    "bayar", "biaya", "daftar", "antri", "rumah", "sakit", "rujuk",
]

# Ambang heuristik pengaman input agar teks acak/simbol tidak masuk ke klasifikasi.
VALIDASI_AMBANG = {
    "min_huruf_tanpa_vokal": 5,
    "rasio_vokal_min": 0.20,
    "rasio_vokal_maks": 0.70,
    "dominasi_karakter_maks": 0.60,
    "ulang_beruntun_maks": 4,
    "konsonan_beruntun_maks": 4,
    "min_panjang_cek_dominasi": 3,
}

# Kamus slang cadangan dari notebook jika berkas model belum disalin ke folder model/.
DEFAULT_SLANG_DICT = {
    "gk": "tidak", "ga": "tidak", "gak": "tidak", "tdk": "tidak", "ngga": "tidak",
    "nggak": "tidak", "ngk": "tidak", "tak": "tidak", "gabisa": "tidak bisa",
    "gapunya": "tidak punya", "gajelas": "tidak jelas",
    "yg": "yang", "dgn": "dengan", "utk": "untuk", "bgt": "banget",
    "apk": "aplikasi", "app": "aplikasi", "sy": "saya", "sya": "saya",
    "dr": "dokter", "rs": "rumah sakit", "udh": "sudah", "sdh": "sudah",
    "sdah": "sudah", "blm": "belum", "tp": "tapi", "klo": "kalau",
    "kalo": "kalau", "jd": "jadi", "aja": "saja", "ajaa": "saja",
    "bs": "bisa", "lg": "lagi", "karna": "karena", "krn": "karena",
    "dlu": "dulu", "msuk": "masuk", "pasword": "password", "nmer": "nomor",
    "eror": "error", "erorr": "error", "trimakasih": "terima kasih", "makasih": "terima kasih",
}
