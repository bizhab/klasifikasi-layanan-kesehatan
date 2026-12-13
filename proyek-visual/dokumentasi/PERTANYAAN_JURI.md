# 20 Pertanyaan Juri dan Jawaban

Jawaban dirancang singkat, jelas, dan dapat langsung dipakai saat presentasi.

## 1. Apa tujuan proyek ini?

**Jawaban:** Membantu mengarahkan pertanyaan layanan kesehatan berbahasa Indonesia ke lima loket yang paling sesuai: Pendaftaran, Jadwal Dokter, Informasi Obat, Biaya, atau Fasilitas Kesehatan. Sistem ini bukan untuk diagnosis medis.

## 2. Mengapa topiknya dibuat dalam bentuk lima loket?

**Jawaban:** Lima loket mengikuti lima kategori hasil eksperimen. Bentuk loket juga memudahkan pengguna melihat tujuan pertanyaan secara visual dan tidak hanya melalui teks.

## 3. Berapa banyak data yang digunakan?

**Jawaban:** Ada 5.000 pertanyaan: 1.000 data untuk tiap lima kategori. Sebanyak 4.050 digunakan untuk pelatihan dan 1.000 digunakan untuk pengujian.

## 4. Apakah model dilatih lagi saat aplikasi dijalankan?

**Jawaban:** Tidak. Backend hanya memuat artefak model yang sudah dilatih pada notebook Kaggle. Jadi bobot prediksi tidak berubah saat aplikasi web berjalan.

## 5. Berapa jumlah model yang dibandingkan?

**Jawaban:** Ada sembilan kombinasi pada eksperimen, dari tiga representasi teks—BoW, TF-IDF, dan Word2Vec—serta tiga algoritma—Naive Bayes, SVM, dan Logistic Regression.

## 6. Mengapa Logistic Regression dipilih sebagai model utama?

**Jawaban:** Logistic Regression + TF-IDF memiliki akurasi 81,1% dan Macro F1 80,99%. Model ini dipilih karena menyediakan `predict_proba`, sehingga aplikasi dapat menampilkan probabilitas kelima kategori. SVM lebih unggul sedikit, tetapi tidak mudah menghasilkan probabilitas yang ditampilkan.

## 7. Apa itu TF-IDF?

**Jawaban:** TF-IDF adalah representasi teks yang memberi bobot pada kata berdasarkan frekuensinya dalam dokumen dan seberapa jarang kata tersebut muncul di seluruh data. Kata yang lebih penting memiliki bobot lebih besar.

## 8. Apa perbedaan TF-IDF dan Word2Vec?

**Jawaban:** TF-IDF menghitung bobot kata berdasarkan statistik dokumen. Word2Vec menghasilkan vektor makna kata berdasarkan konteks kemunculan kata. Pada eksperimen ini TF-IDF memberikan hasil yang lebih baik.

## 9. Apa kegunaan Word2Vec dalam aplikasi?

**Jawaban:** Word2Vec dipakai sebagai representasi pembanding model Logistic Regression. Model juga menyediakan kosakata untuk peta PCA dan menghitung rata-rata embedding kalimat untuk prediksi Word2Vec.

## 10. Tahapan preprocessing apa saja yang dilakukan?

**Jawaban:** Ada tujuh tahap: case folding, hapus URL dan HTML, normalisasi angka ulang, hapus non-huruf, normalisasi slang, hapus stopword, dan stemming menggunakan Sastrawi.

## 11. Mengapa kata negasi tidak dibuang?

**Jawaban:** Kata seperti `tidak`, `bukan`, `belum`, `jangan`, dan `tanpa` dapat mengubah makna kalimat. Sistem mengeluarkan kata tersebut dari daftar stopword agar makna kalimat tetap terjaga.

## 12. Bagaimana model menerima teks pengguna?

**Jawaban:** Teks dibersihkan menjadi token stem, kemudian dikonversi oleh TF-IDF menjadi vektor. Vektor tersebut dikirim ke Logistic Regression untuk mendapatkan kelas dan probabilitas.

## 13. Apa itu `/api/predict`?

**Jawaban:** `/api/predict` adalah endpoint FastAPI untuk menerima pertanyaan pengguna dalam JSON, memvalidasi teks, melakukan prediksi, dan mengembalikan kategori beserta probabilitas.

## 14. Apa itu `/api/preprocess`?

**Jawaban:** Endpoint ini mengembalikan tahap hasil pembersihan teks, token, ringkasan fitur TF-IDF, status validasi, dan klasifikasi. Data ini ditampilkan pada kartu tahap pembersihan teks di frontend.

## 15. Bagaimana input acak atau tidak bermakna ditangani?

**Jawaban:** Modul `validasi.py` memeriksa pola huruf acak, dominasi karakter, vokal, konsonan beruntun, dan apakah teks memiliki token yang ada pada kosakata TF-IDF. Teks yang tidak valid tidak dikirim ke model.

## 16. Berapa hasil terbaik pada eksperimen?

**Jawaban:** SVM + TF-IDF menjadi model terbaik dengan akurasi 82,0% dan Macro F1 81,91%. Hasil ini dibaca dari data notebook dan disimpan pada `data/metrics.json`.

## 17. Apa arti Macro F1 pada proyek ini?

**Jawaban:** Macro F1 menghitung rata-rata F1 untuk kelima kategori secara seimbang. Dengan demikian, performa setiap kategori dihitung secara setara meskipun jumlah data per kategori sama.

## 18. Mengapa model masih bisa salah?

**Jawaban:** Ada kosakata yang ambigu atau digunakan lintas kategori, misalnya `daftar`, `obat`, `aplikasi`, dan `rumah sakit`. Pada Logistic Regression, terdapat 189 kesalahan dari 1.000 data uji, atau 18,9%.

## 19. Apa teknologi yang digunakan pada backend dan frontend?

**Jawaban:** Backend menggunakan Python, FastAPI, scikit-learn, gensim, Sastrawi, dan joblib. Frontend menggunakan HTML, CSS, JavaScript, SVG, dan Fetch API. Seluruh aplikasi disajikan melalui satu server FastAPI.

## 20. Bagaimana cara menjalankan aplikasi dari awal?

**Jawaban:**

1. Masukkan dua model ke folder `model/`.
2. Pasang paket dengan `pip install -r requirements.txt`.
3. Jalankan `uvicorn backend.main:app --reload` dari folder proyek.
4. Buka `http://localhost:8000` pada browser.

---

## Ringkasan Jawaban Andal untuk Habib

Gunakan rangkaian berikut jika juri bertanya tentang model:

> “Kami mengolah 5.000 pertanyaan menjadi lima kategori. Teks dibersihkan dalam tujuh tahap, lalu dikonversi menggunakan TF-IDF. Kami membandingkan sembilan kombinasi model. SVM + TF-IDF memperoleh performa tertinggi, yaitu akurasi 82,0%, tetapi Logistic Regression + TF-IDF dipilih sebagai model utama karena dapat memberikan probabilitas kelima loket.”

## Ringkasan Jawaban Andal untuk Sakina

> “Pengguna mengetik pertanyaan atau memilih contoh. Teks dikirim melalui Fetch API ke FastAPI, diproses di backend, kemudian hasil kategori ditampilkan pada visual lima loket beserta probabilitas dan animasi pasien.”

## Ringkasan Jawaban Andal untuk Khairul

> “Aplikasi dijalankan menggunakan FastAPI dan satu perintah server. Dua artefak model dimuat sekali saat startup, lalu frontend dan endpoint API dapat diakses melalui satu alamat. Batas model adalah kemungkinan salah prediksi pada teks yang ambigu atau kosakata yang belum dikenali.”
