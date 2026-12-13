"""Router untuk endpoint prediksi kategori dan rincian tahapan analisis teks."""
from fastapi import APIRouter, HTTPException

from backend.schemas import PredictResponse, PreprocessResponse, TeksRequest
from backend.services.analisis import analisis
from backend.services.model_loader import registry

router = APIRouter(prefix="/api", tags=["Prediksi & Preprocessing"])


@router.post("/predict", response_model=PredictResponse)
def post_predict(payload: TeksRequest) -> dict:
    """Menerima pertanyaan pasien lalu mengembalikan hasil validasi, loket tujuan, dan pembanding."""
    teks = payload.teks.strip()
    if not teks:
        raise HTTPException(status_code=400, detail="Pertanyaan tidak boleh kosong.")

    try:
        return analisis(teks, registry)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc


@router.post("/preprocess", response_model=PreprocessResponse)
def post_preprocess(payload: TeksRequest) -> dict:
    """Mengembalikan rincian 7 tahap preprocessing, vektor TF-IDF, dan klasifikasi jika valid."""
    teks = payload.teks.strip()
    if not teks:
        raise HTTPException(status_code=400, detail="Masukkan teks terlebih dahulu untuk melihat tahapan preprocessing.")

    try:
        return analisis(teks, registry)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
