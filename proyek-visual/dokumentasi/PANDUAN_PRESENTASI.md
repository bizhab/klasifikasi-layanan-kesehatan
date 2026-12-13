# Panduan Presentasi — Lima Loket Triase

Dokumen ini dipakai untuk presentasi kelompok. Penjelasan dibuat singkat agar mudah dipahami juri.

## 1. Pembagian Pembicara

Pembagian ini membuat pembahasan Habib paling banyak.

| Pembicara | Bagian utama | Durasi contoh |
|---|---|---:|
| **Habib** | Masalah, konsep sistem, dataset, alur model, preprocessing, prediksi, hasil evaluasi | ±6 menit |
| **Sakina** | Tampilan visual, demo aplikasi, interaksi pasien, hasil kategori dan probabilitas | ±3 menit |
| **Khairul** | Cara menjalankan, kelemahan model, evaluasi, penutup | ±2 menit |

Urutan presentasi: **Habib → Sakina → Khairul**.

---

## 2. Naskah Singkat

### Pembicara 1 — Habib

**Pembuka**

> “Kelompok kami membuat aplikasi klasifikasi pertanyaan layanan kesehatan berbahasa Indonesia. Pertanyaan pengguna diarahkan ke lima loket: Pendaftaran, Jadwal Dokter, Informasi Obat, Biaya, atau Fasilitas Kesehatan.”

**1. Masalah dan tujuan**

- Pengguna sering kebingungan pertanyaan harus ditujukan ke layanan mana.
- Sistem mengubah pertanyaan menjadi kategori loket secara otomatis.
- Tujuannya bukan memberikan diagnosis medis, tetapi membantu mengarahkan pertanyaan.

**2. Dataset dan model**

- Dataset berisi **5.000 pertanyaan**.
- Terdiri atas **5 kategori**, masing-masing 1.000 data.
- Pembagian: 4.050 data latih dan 1.000 data uji.
- Data latih asli berjumlah 4.000 ditambah 50 kalimat penyeimbang.
- Setiap kategori dalam data uji memiliki 200 pertanyaan.

**3. Representasi teks**

- **TF-IDF** mengubah teks menjadi angka berdasarkan kata penting.
- **BoW** menghitung kemunculan kata.
- **Word2Vec** mengubah kata menjadi vektor makna dengan 100 dimensi.
- Ukuran kosakata Word2Vec adalah 2.512 kata dan TF-IDF berisi hingga 5.000 fitur.

**4. Hasil model**

| Model | Accuracy | Macro F1 |
|---|---:|---:|
| SVM + TF-IDF | 82,0% | 81,91% |
| Logistic Regression + TF-IDF | 81,1% | 80,99% |
| Logistic Regression + BoW | 81,73% | 81,73% |
| Logistic Regression + Word2Vec | 73,81% | 73,61% |

- **SVM + TF-IDF** memiliki skor tertinggi.
- Namun, **Logistic Regression + TF-IDF** dipilih sebagai model utama aplikasi.
- Alasannya, Logistic Regression menyediakan `predict_proba`, sehingga dapat menampilkan persentase untuk kelima loket.

**5. Alur preprocessing**

Kalimat pengguna diproses melalui tujuh tahap:

1. **Case Folding**: semua huruf menjadi huruf kecil.
2. **Hapus URL dan HTML**: tautan dan tag dibuang.
3. **Normalisasi angka ulang**: bentuk seperti `bisa2` dinormalisasi menjadi `bisa`.
4. **Hapus non-huruf**: angka dan tanda baca dibuang.
5. **Normalisasi slang**: contoh `gk` menjadi `tidak`, `dr` menjadi `dokter`, dan `rs` menjadi `rumah sakit`.
6. **Hapus stopword**: kata umum dibuang. Kata negasi seperti `tidak`, `bukan`, `belum`, `jangan`, dan `tanpa` dipertahankan.
7. **Stemming Sastrawi**: kata menjadi bentuk dasar. Contoh `pembayaran` dapat menjadi `bayar`.

**6. Alur prediksi**

1. Pengguna memasukkan pertanyaan.
2. Browser mengirim teks ke API menggunakan metode `POST`.
3. FastAPI menjalankan preprocessing dan validasi.
4. Teks bersih diubah menjadi vektor TF-IDF.
5. Logistic Regression menghitung probabilitas kelima kategori.
6. API mengembalikan kategori utama dan skor probabilitas.
7. Browser menampilkan hasil dan menggerakkan pasien ke loket yang dipilih.

Alur ringkas:

```mermaid
flowchart LR
    A[Pengguna] --> B[Browser]
    B --> C[POST /api/predict]
    C --> D[Validasi & Preprocessing]
    D --> E[TF-IDF]
    E --> F[Logistic Regression]
    F --> G[Probabilitas 5 Loket]
    G --> B
```

### Pembicara 2 — Sakina

**Penjelasan tampilan**

- Header menjelaskan fungsi aplikasi.
- Pengguna dapat mengetik pertanyaan atau memilih lima contoh cepat.
- Pemodelan visual memakai meja triase dan lima loket berwarna.
- Pasien bergerak ke loket hasil prediksi.
- Bagian kiri menampilkan tahap pembersihan teks.
- Bagian kanan menampilkan probabilitas kelima loket dan perbandingan model.

**Saat demo**

Contoh pertanyaan:

> “jadwal praktek dokter anak hari sabtu jam berapa?”

Tunjukkan urutan ini:

1. Teks dikirim ke backend.
2. Teks berubah menjadi kata yang sudah dibersihkan.
3. Loket **Jadwal Dokter** muncul sebagai kategori utama.
4. Sistem menampilkan persentase tiap loket.
5. Pasien berjalan menuju loket jadwal.

Contoh kedua:

> “resep obat bisa ditebus di apotek mana?”

Harapkan loket **Informasi Obat**.

### Pembicara 3 — Khairul

**Cara menjalankan aplikasi**

1. Masuk ke folder proyek.
2. Aktifkan Python environment.
3. Pasang paket menggunakan `pip install -r requirements.txt`.
4. Pastikan dua berkas model ada pada folder `model/`.
5. Jalankan `uvicorn backend.main:app --reload`.
6. Buka `http://localhost:8000`.

**Penutup**

> “Model dipilih dari hasil eksperimen notebook dan dimuat tanpa dilatih ulang di web. Aplikasi ini membantu pengarahannya, tetapi tidak menggantikan tenaga kesehatan.”

---

## 3. Struktur File yang Penting

| Bagian | File | Fungsi ringkas |
|---|---|---|
| Pintu masuk backend | `backend/main.py` | Membuat FastAPI, memuat model, dan menyajikan frontend |
| Konfigurasi | `backend/config.py` | Path model, kategori, contoh pertanyaan, dan ambang validasi |
| Pemuat model | `backend/services/model_loader.py` | Memuat `.joblib` dan Word2Vec sekali saat server menyala |
| Preprocessing | `backend/services/preprocessing.py` | Membersihkan dan mengubah teks menjadi token |
| Validasi | `backend/services/validasi.py` | Menolak teks acak atau tanpa kosakata yang dikenali |
| Prediksi | `backend/services/analisis.py` | Menggabungkan preprocessing, TF-IDF, dan empat model |
| Endpoint API | `backend/routers/predict.py` | Menangani `/api/predict` dan `/api/preprocess` |
| Statistik | `backend/routers/insights.py` | Menyediakan metrics, confusion matrix, error, dan PCA |
| Tampilan | `frontend/index.html` | Struktur halaman |
| Pengendali UI | `frontend/js/main.js` | Menghubungkan form, panggung, dan hasil |
| Komunikasi UI | `frontend/js/api.js` | Mengirim permintaan ke FastAPI |
| Data evaluasi | `data/metrics.json` | Accuracy dan Macro F1 hasil notebook |

---

## 4. Cara Menjalankan dari Terminal Windows

Buka terminal pada folder **proyek-visual**, lalu jalankan:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

Jika activation policy menghalangi, gunakan Command Prompt:

```bat
.venv\Scripts\activate.bat
```

Periksa aplikasi melalui:

- `http://localhost:8000` — halaman utama.
- `http://localhost:8000/docs` — dokumentasi endpoint FastAPI.
- `http://localhost:8000/api/health` — status model.

Untuk mode demo UI tanpa backend:

```text
http://localhost:8000/?demo
```

Pastikan saat presentasi dua berkas berikut tersedia:

- `model/model_klasifikasi_kesehatan.joblib`
- `model/word2vec_kesehatan.model`

---

## 5. Alur Sistem Lengkap

```mermaid
sequenceDiagram
    participant U as Pengguna
    participant UI as Frontend
    participant API as FastAPI
    participant P as Preprocessing
    participant V as TF-IDF
    participant M as Logistic Regression

    U->>UI: Menulis pertanyaan
    UI->>API: POST /api/predict
    UI->>API: POST /api/preprocess
    API->>P: Bersihkan & stem teks
    P->>API: 7 tahap + clean text
    API->>V: Transform clean text
    V->>M: Vektor TF-IDF
    M->>API: Prediksi & probabilitas
    API->>UI: Kategori & data analisis
    UI->>U: Loket + animasi pasien
```

---

## 6. Checklist Sebelum Presentasi

- [ ] Laptop dapat membuka VS Code dan terminal.
- [ ] Dua file model sudah ada di folder `model/`.
- [ ] Dependensi sudah terpasang.
- [ ] Server FastAPI berhasil berjalan.
- [ ] Halaman `http://localhost:8000` terbuka.
- [ ] Dicoba minimal tiga pertanyaan contoh.
- [ ] Dicoba satu teks acak untuk menunjukkan validasi.
- [ ] Dicoba membuka `http://localhost:8000/docs`.
- [ ] Sakina sudah menyiapkan urutan klik demo.
- [ ] Khairul menguasai cara menjalankan ulang jika server mati.

## 7. Kelemahan yang Perlu Disampaikan Jujur

- Model dapat salah karena kata tertentu muncul lintas kategori.
- Dataset 5.000 pertanyaan masih terbatas dan dapat memiliki kesalahan pengetikan.
- Pada data uji, Logistic Regression melakukan 189 kesalahan dari 1.000 data, atau 18,9%.
- Word2Vec menghasilkan performa lebih rendah dibanding TF-IDF pada eksperimen ini.
- Sistem tidak melakukan diagnosis dan tidak boleh dipakai sebagai pengganti dokter.
