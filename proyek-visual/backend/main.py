"""Titik masuk utama aplikasi FastAPI: konfigurasi CORS, startup model, router API, dan file statis."""
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from backend.config import FRONTEND_DIR
from backend.routers import insights, predict
from backend.services.model_loader import load_models


@asynccontextmanager
async def lifespan(_: FastAPI):
    """Memuat artefak model sekali saat server dinyalakan agar permintaan pertama tetap cepat."""
    load_models()
    yield


app = FastAPI(
    title="Lima Loket — Klasifikasi Pertanyaan Layanan Kesehatan",
    description="API dan antarmuka visual untuk Projek Final NLP Kelompok 2.",
    version="1.0.0",
    lifespan=lifespan,
)

# Mengizinkan akses lintas origin bila frontend diakses lewat port terpisah saat pengembangan.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict.router)
app.include_router(insights.router)

# Menyajikan antarmuka web dari root "/" sehingga seluruh aplikasi berjalan dengan satu perintah.
if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")
