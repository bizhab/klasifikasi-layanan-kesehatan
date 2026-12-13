---
title: Lima Loket Kesehatan
emoji: 🏥
colorFrom: green
colorTo: blue
sdk: docker
app_port: 7860
pinned: false
---

# Lima Loket Triase — Visualisasi Klasifikasi Pertanyaan Layanan Kesehatan

Aplikasi web interaktif untuk Projek Final NLP Kelompok 2 (UIN Alauddin Makassar) yang mengarahkan pertanyaan layanan kesehatan berbahasa Indonesia ke lima loket kategori memakai artefak model asli hasil notebook Kaggle.

## Konsep Visual yang Diusulkan & Pilihan

1. **Meja Triase & Lima Loket Pelayanan (Dipilih)**: Metafora meja triase klinik hangat tempat pertanyaan pasien disaring lewat 7 tahap lalu diarahkan ke salah satu dari 5 loket berwarna tenang.
2. **Papan Penunjuk Arah Rumah Sakit**: Metafora *wayfinding* koridor rumah sakit dengan panah jalur dan jarak kepercayaan.
3. **Mesin Penyortir Surat Medis**: Metafora penyortiran surat masuk ke lima kotak loket lengkap dengan cap kategori.

**Alasan pemilihan Konsep 1**: Paling selaras dengan identitas asli aplikasi "Lima Loket", membedakan antarmuka dari tampilan dashboard SaaS generik, menjaga fokus pengguna pada alur triase pasien dari kalimat mentah hingga loket tujuan, serta tetap ringkas dan terbaca rapi dari layar ponsel 360px hingga desktop.

## Tampilan

Antarmuka memakai tema terang bergaya kartun datar bergaris tepi tebal dengan adegan **pasien berjalan menuju loket**: pasien berangkat dari sisi kiri, berpikir sejenak, berjalan ke loket hasil prediksi, pintu terbuka, lalu pasien masuk dan loket beranimasi.
Di bawah panggung tampil dua kartu utama: **Tahap pembersihan teks** (7 tahap preprocessing live dari backend) dan **Probabilitas tiap loket** lengkap dengan nama model utama (`Logistic Regression + TF-IDF`) serta tabel perbandingan 4 model.
Antarmuka versi sebelumnya disimpan utuh di `frontend-lama/` sebagai cadangan.

## Cara Menjalankan

1. Salin dua file model asli dari Kaggle (`/kaggle/working`) ke folder `proyek-visual/model/`:
   - `model_klasifikasi_kesehatan.joblib`
   - `word2vec_kesehatan.model`
2. Pasang dependensi dan jalankan server dari dalam folder `proyek-visual/`:

```bash
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

3. Buka browser ke `http://localhost:8000`.

## Alur Sistem (Satu Paragraf)

Pengguna mengetik pertanyaan di **browser** lalu mengirimkannya melalui Fetch API ke endpoint `POST /api/predict` dan `POST /api/preprocess` di **API FastAPI**, yang meneruskannya ke modul **preprocessing** identik notebook (case folding, hapus URL/HTML, normalisasi angka ulang, hapus non-huruf, kamus slang, penghapusan stopword dengan negasi dipertahankan, serta stemming Sastrawi), kemudian mengubah teks menjadi vektor TF-IDF dan rata-rata embedding Word2Vec untuk diprediksi oleh **model asli** (`Logistic Regression + TF-IDF` sebagai model utama dengan probabilitas 5 loket, ditambah pembanding `SVM + TF-IDF`, `Naive Bayes + TF-IDF`, dan `Logistic Regression + Word2Vec`), lalu mengembalikan **hasil** rute loket dan rincian tiap tahap kembali ke antarmuka web.

## Daftar File dan Fungsinya

| File | Fungsi |
| :--- | :--- |
| `backend/main.py` | Membuat app FastAPI, CORS, startup loader, router API, dan menyajikan folder `frontend/`. |
| `backend/config.py` | Menyimpan path file model/data, daftar 5 kategori, 5 contoh soal, dan kata target PCA. |
| `backend/schemas.py` | Mendefinisikan skema Pydantic untuk validasi request dan response API. |
| `backend/services/model_loader.py` | Memuat `.joblib` dan Word2Vec sekali saat server menyala. |
| `backend/services/preprocessing.py` | Fungsi `clean_and_tokenize`, `get_doc_embedding`, dan rincian 7 tahap preprocessing. |
| `backend/services/predictor.py` | Menjalankan prediksi model utama (dengan probabilitas) dan 3 model pembanding. |
| `backend/services/analytics.py` | Membaca JSON statistik notebook dan menghitung PCA 2D langsung dari Word2Vec asli. |
| `backend/routers/predict.py` | Endpoint `POST /api/predict` dan `POST /api/preprocess`. |
| `backend/routers/insights.py` | Endpoint `GET /api/health`, `/api/metrics`, `/api/confusion/{model}`, `/api/errors`, `/api/pca`. |
| `data/metrics.json` | Data akurasi dan Macro F1 dari 3 fitur × 3 algoritma hasil evaluasi notebook. |
| `data/confusion.json` | Matriks kebingungan TF-IDF untuk Naive Bayes, SVM, dan Logistic Regression. |
| `data/errors.json` | 10 sampel kasus salah prediksi LR + TF-IDF dari sel error analysis notebook. |
| `frontend/index.html` | Struktur semantik halaman Meja Triase dan 5 bagian visualisasi. |
| `frontend/css/tokens.css` | Variabel warna mode terang/gelap, 5 warna kategori senada, dan tipografi. |
| `frontend/css/base.css` | Gaya dasar responsif, ritme ruang lega, fokus keyboard, dan header/footer. |
| `frontend/css/animations.css` | Animasi CSS ringan untuk 5 ilustrasi SVG dan aturan `prefers-reduced-motion`. |
| `frontend/css/components.css` | Gaya ruang triase asimetris, panggung hasil, badge kategori, dan panel detail. |
| `frontend/css/insights.css` | Gaya token bersih, angka besar akurasi, matriks, kartu salah, dan peta PCA. |
| `frontend/js/components/illustrations/index.js` | Pemeta nama kategori ke komponen ilustrasi SVG ukuran besar maupun mini. |
| `frontend/js/components/illustrations/pendaftaran.js` | Ilustrasi resepsionis dengan papan klip dan animasi centang daftar. |
| `frontend/js/components/illustrations/jadwal.js` | Ilustrasi dokter dengan jam dinding berputar pelan. |
| `frontend/js/components/illustrations/obat.js` | Ilustrasi apoteker dengan botol obat dan pil melompat kecil. |
| `frontend/js/components/illustrations/biaya.js` | Ilustrasi kasir dengan kartu pembayaran bergeser dan koin. |
| `frontend/js/components/illustrations/fasilitas.js` | Ilustrasi gedung rumah sakit dengan lampu berkedip dan ambulans melintas. |
| `frontend/js/api.js` | Pembungkus `fetch` ke seluruh endpoint backend dengan pesan error ramah. |
| `frontend/js/state.js` | Pengelola tema terang/gelap, peta metadata 5 loket, dan helper sanitasi HTML. |
| `frontend/js/components/triageForm.js` | Input pertanyaan, 5 tombol contoh cepat, dan validasi masukan. |
| `frontend/js/components/predictionResult.js` | Tampilan loket pemenang, animasi probabilitas 5 kategori, dan tabel pembanding. |
| `frontend/js/components/preprocessSteps.js` | Visualisasi langsung 7 tahap pembersihan teks pada kalimat yang diketik pengguna. |
| `frontend/js/components/metricsChart.js` | Perbandingan Accuracy vs Macro F1 dengan penanda model terbaik (SVM + TF-IDF 82,0%). |
| `frontend/js/components/confusionMatrix.js` | Confusion matrix interaktif per model dan penjelasan otomatis per baris kategori. |
| `frontend/js/components/errorCards.js` | 10 kartu kasus salah prediksi beserta catatan alasan ambiguitas kosakata. |
| `frontend/js/components/pcaMap.js` | Peta sebaran 13 kata kunci Word2Vec dalam SVG dari perhitungan PCA backend. |
| `frontend/js/main.js` | Pengendali utama yang menghubungkan form, tema, dan pemuatan data awal. |

## Cara Menjelaskan ke Asdos

1. **Model tidak dilatih ulang di web**: Backend hanya memuat `model_klasifikasi_kesehatan.joblib` dan `word2vec_kesehatan.model` sekali saat startup, sehingga bobot dan prediksi 100% identik dengan hasil notebook Kaggle.
2. **Preprocessing harus identik latih dan uji**: Fungsi `clean_and_tokenize` di backend menyalin persis 7 langkah notebook (termasuk menjaga kata negasi `tidak/bukan/belum/jangan/tanpa` dan ekspansi slang) supaya fitur yang masuk ke vectorizer tidak melenceng.
3. **Alasan Logistic Regression jadi model utama**: Meskipun `SVM + TF-IDF` unggul tipis di akurasi (82,0% vs 81,1%), `Logistic Regression + TF-IDF` menyediakan `predict_proba` sehingga sistem bisa menampilkan persentase keyakinan ke-5 loket.
4. **Semua angka evaluasi murni dari notebook**: Data 5.000 pertanyaan (4.050 latih dengan 50 kalimat penyeimbang, 1.000 uji murni), Macro F1, confusion matrix, dan 10 kasus salah berasal langsung dari output sel evaluasi notebook tanpa angka karangan.
5. **Analisis kesalahan & PCA memberi wawasan batas model**: Kasus salah (18,9%) umumnya terjadi karena kata seperti *daftar*, *obat*, atau *aplikasi* muncul lintas kategori, sementara peta PCA menunjukkan kata bermakna dekat (*dokter–jadwal–praktek*, *obat–resep–apotek*) berkelompok di ruang Word2Vec.
