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


class PreprocessResponse(BaseModel):
    """Respons endpoint /api/preprocess berisi hasil akhir dan rincian 7 tahap."""
    teks_asli: str
    clean_text: str
    tokens: list[str]
    tahapan: list[TahapPreprocess]


class PredictResponse(BaseModel):
    """Respons endpoint /api/predict berisi loket tujuan, probabilitas, dan pembanding."""
    teks_asli: str
    clean_text: str
    tokens: list[str]
    prediksi_utama: str
    probabilitas: list[ProbabilitasKategori]
    pembanding: list[PembandingModel]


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
