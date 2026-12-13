"""Router untuk endpoint statistik evaluasi, confusion matrix, error analysis, dan PCA."""
from fastapi import APIRouter, HTTPException

from backend.config import CONTOH_PERTANYAAN
from backend.schemas import PcaResponse
from backend.services.analytics import compute_word2vec_pca, read_json_data
from backend.services.model_loader import registry

router = APIRouter(prefix="/api", tags=["Statistik & Wawasan Model"])


@router.get("/health")
def get_health() -> dict:
    """Memberi informasi kesiapan berkas model dan daftar contoh pertanyaan awal."""
    return {
        "status": "siap" if registry.tersedia else "model_belum_disalin",
        "model_tersedia": registry.tersedia,
        "pesan": registry.pesan_error or "Model asli siap digunakan.",
        "contoh": CONTOH_PERTANYAAN,
    }


@router.get("/metrics")
def get_metrics() -> dict:
    """Mengembalikan perbandingan Accuracy dan Macro F1 dari seluruh eksperimen notebook."""
    return read_json_data("metrics.json")


@router.get("/confusion/{model}")
def get_confusion(model: str) -> dict:
    """Mengembalikan confusion matrix TF-IDF untuk model yang dipilih (nb, svm, atau lr)."""
    kode = model.lower().strip()
    data = read_json_data("confusion.json")
    if kode not in data["matriks"]:
        raise HTTPException(status_code=404, detail="Model tidak dikenal. Pilih antara nb, svm, atau lr.")

    return {
        "fitur": data["fitur"],
        "total_uji": data["total_uji"],
        "uji_per_kelas": data["uji_per_kelas"],
        "kelas": data["kelas"],
        "kode": kode,
        **data["matriks"][kode],
    }


@router.get("/errors")
def get_errors() -> dict:
    """Mengembalikan 10 sampel kasus salah prediksi LR + TF-IDF dari sel error analysis notebook."""
    return read_json_data("errors.json")


@router.get("/pca", response_model=PcaResponse)
def get_pca() -> dict:
    """Menghitung dan mengembalikan koordinat PCA 2D dari Word2Vec asli."""
    return compute_word2vec_pca(registry)
