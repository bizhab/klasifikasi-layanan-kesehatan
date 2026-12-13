// Modul komunikasi API ke backend FastAPI dengan penanganan galat berbahasa Indonesia.

async function requestJson(url, options = {}) {
  // Mengirim permintaan HTTP dan menerjemahkan kegagalan jaringan atau server ke pesan ramah.
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("Server tidak dapat dihubungi. Pastikan perintah uvicorn backend.main:app --reload sedang berjalan.");
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const detail = data && data.detail ? data.detail : `Terjadi galat server (HTTP ${response.status}).`;
    const err = new Error(detail);
    err.status = response.status;
    throw err;
  }
  return data;
}

export function fetchHealth() {
  return requestJson("/api/health");
}

export function postPredict(teks) {
  return requestJson("/api/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks }),
  });
}

export function postPreprocess(teks) {
  return requestJson("/api/preprocess", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ teks }),
  });
}

export function fetchMetrics() {
  return requestJson("/api/metrics");
}

export function fetchConfusion(model) {
  return requestJson(`/api/confusion/${encodeURIComponent(model)}`);
}

export function fetchErrors() {
  return requestJson("/api/errors");
}

export function fetchPca() {
  return requestJson("/api/pca");
}
