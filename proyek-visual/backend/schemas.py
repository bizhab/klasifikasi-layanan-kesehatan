"""Skema Pydantic untuk validasi permintaan dan format respons API."""
from pydantic import BaseModel, Field


class TeksRequest(BaseModel):
    """Permintaan berisi teks pertanyaan pasien yang akan diproses."""
    teks: str = Field(..., description="Kalimat pertanyaan layanan kesehatan dari pengguna.")


class ProbabilitasKategori(BaseModel):
    """Skor probabilitas persentase untuk satu kategori loket layanan."""
    kategori: str
    probabilitas: float


class PembandingModel(BaseModel):
    """Hasil prediksi satu model pembanding untuk dibandingkan dengan model utama."""
    model: str
    prediksi: str
    utama: bool = False


class TahapPreprocess(BaseModel):
    """Detail perubahan teks pada setiap tahap dari 7 langkah preprocessing."""
    nomor: int
    nama: str
    penjelasan: str
    hasil: str


class IstilahBobot(BaseModel):
    """Pasangan kata dan bobot TF-IDF pada dokumen masukan."""
    kata: str
    bobot: float


class VektorInfo(BaseModel):
    """Ringkasan representasi teks yang dipakai model."""
    jumlah_fitur: int
    fitur_aktif: int
    istilah_teratas: list[IstilahBobot]
    metode: str = "TF-IDF"


class KlasifikasiInfo(BaseModel):
    """Ringkasan hasil klasifikasi model utama untuk tahap 9."""
    model: str
    kategori: str
    probabilitas: dict[str, float]


class PreprocessResponse(BaseModel):
    """Respons endpoint /api/preprocess berisi 7 tahap, status validasi, vektor, dan klasifikasi."""
    teks_asli: str
    clean_text: str
    tokens: list[str]
    tahapan: list[TahapPreprocess]
    valid: bool = True
    alasan: str | None = None
    vektor: VektorInfo | None = None
    klasifikasi: KlasifikasiInfo | None = None


class PredictResponse(BaseModel):
    """Respons endpoint /api/predict berisi loket tujuan, probabilitas, pembanding, dan validasi."""
    teks_asli: str
    clean_text: str
    tokens: list[str]
    prediksi_utama: str | None = None
    probabilitas: list[ProbabilitasKategori]
    pembanding: list[PembandingModel]
    valid: bool = True
    alasan: str | None = None


class PcaPoint(BaseModel):
    """Koordinat dua dimensi hasil PCA untuk satu kata pada peta Word2Vec."""
    kata: str
    x: float
    y: float


class PcaResponse(BaseModel):
    """Respons endpoint /api/pca beserta status ketersediaan model Word2Vec."""
    tersedia: bool
    pesan: str
    variansi_dijelaskan: list[float]
    titik: list[PcaPoint]
