"""Router untuk endpoint prediksi kategori dan rincian 7 tahap preprocessing."""
from fastapi import APIRouter, HTTPException

from backend.schemas import PredictResponse, PreprocessResponse, TeksRequest
from backend.services.model_loader import registry
from backend.services.predictor import predict_question
from backend.services.preprocessing import preprocess_with_steps

router = APIRouter(prefix="/api", tags=["Prediksi & Preprocessing"])


@router.post("/predict", response_model=PredictResponse)
def post_predict(payload: TeksRequest) -> dict:
    """Menerima teks pertanyaan pasien lalu mengembalikan prediksi loket utama dan 3 pembanding."""
    teks = payload.teks.strip()
    if not teks:
        raise HTTPException(status_code=400, detail="Pertanyaan tidak boleh kosong.")

    try:
        return predict_question(teks, registry)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc


@router.post("/preprocess", response_model=PreprocessResponse)
def post_preprocess(payload: TeksRequest) -> dict:
    """Mengembalikan hasil transformasi teks pada setiap tahap dari 7 langkah preprocessing."""
    teks = payload.teks.strip()
    if not teks:
        raise HTTPException(status_code=400, detail="Masukkan teks terlebih dahulu untuk melihat tahapan preprocessing.")

    slang_dict = registry.slang_dict or {}
    return preprocess_with_steps(teks, slang_dict)
