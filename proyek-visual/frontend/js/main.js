// Pengendali utama halaman: menginisialisasi tema, form triase, preprocessing live, dan data analitik.
import { fetchErrors, fetchHealth, fetchMetrics, fetchPca, postPredict } from "./api.js";
import { setupConfusionMatrix } from "./components/confusionMatrix.js";
import { renderErrorCards } from "./components/errorCards.js";
import { setupMetricsChart } from "./components/metricsChart.js";
import { renderPcaMap } from "./components/pcaMap.js";
import { renderEmptyPrediction, renderPredictionResult } from "./components/predictionResult.js";
import { createPreprocessViewer } from "./components/preprocessSteps.js";
import { setupTriageForm } from "./components/triageForm.js";
import { initTheme } from "./state.js";

async function bootstrap() {
  initTheme(document.getElementById("theme-toggle"), document.getElementById("theme-label"));

  const statusPill = document.getElementById("model-status-pill");
  const predictionPanel = document.getElementById("prediction-panel");
  const preprocessViewer = createPreprocessViewer(document.getElementById("preprocess-steps"));
  renderEmptyPrediction(predictionPanel);

  let contohList = [
    "jadwal praktek dokter anak hari sabtu jam berapa?",
    "kapan jadwal tebus resep obat kronis bpjs di apotek",
    "iuran bpjs dibayar tanggal berapa setiap bulan?",
    "mau daftar online tapi kode verifikasi tidak masuk",
    "jam besuk ruang rawat inap kapan?",
  ];

  try {
    const health = await fetchHealth();
    contohList = health.contoh || contohList;
    statusPill.textContent = health.model_tersedia ? "Model Siap" : "Model Belum Ada";
    statusPill.className = `status-pill ${health.model_tersedia ? "ready" : "missing"}`;
    if (!health.model_tersedia) statusPill.title = health.pesan;
  } catch {
    statusPill.textContent = "Server Offline";
    statusPill.className = "status-pill missing";
  }

  let formCtrl = null;
  formCtrl = setupTriageForm({
    contohList,
    onInputChange: (teks) => {
      preprocessViewer.update(teks);
      if (!teks.trim()) renderEmptyPrediction(predictionPanel);
    },
    onSubmit: async (teks) => {
      try {
        const hasil = await postPredict(teks);
        renderPredictionResult(predictionPanel, hasil);
      } catch (err) {
        const tipe = err.status === 422 || err.status === 400 ? "warn" : "error";
        formCtrl.showFeedback(err.message, tipe);
      }
    },
  });

  setupConfusionMatrix(document.getElementById("confusion-container"));

  const [metricsRes, errorsRes, pcaRes] = await Promise.allSettled([
    fetchMetrics(),
    fetchErrors(),
    fetchPca(),
  ]);

  if (metricsRes.status === "fulfilled") {
    setupMetricsChart(document.getElementById("metrics-chart"), metricsRes.value);
  }
  if (errorsRes.status === "fulfilled") {
    renderErrorCards(
      document.getElementById("errors-grid"),
      document.getElementById("errors-summary"),
      errorsRes.value
    );
  }
  if (pcaRes.status === "fulfilled") {
    renderPcaMap(document.getElementById("pca-container"), pcaRes.value);
  }
}

bootstrap();
