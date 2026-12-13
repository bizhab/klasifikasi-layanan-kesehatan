// Komponen kartu input pertanyaan pasien, lima tombol contoh cepat, dan validasi masukan.
import { escapeHtml } from "../state.js";

export function setupTriageForm({ contohList, onSubmit, onInputChange }) {
  const form = document.getElementById("triage-form");
  const textarea = document.getElementById("question-input");
  const examplesBox = document.getElementById("example-buttons");
  const clearBtn = document.getElementById("clear-btn");
  const submitBtn = document.getElementById("predict-btn");
  const feedback = document.getElementById("form-feedback");

  // Membuat lima tombol contoh cepat sesuai daftar dari backend.
  examplesBox.innerHTML = contohList
    .map(
      (teks, idx) =>
        `<button type="button" class="example-btn" data-index="${idx}" title="${escapeHtml(teks)}">Contoh ${idx + 1}</button>`
    )
    .join("");

  const showFeedback = (pesan, tipe = "warn") => {
    feedback.textContent = pesan;
    feedback.className = `feedback-box ${tipe}`;
    feedback.hidden = false;
  };

  const hideFeedback = () => {
    feedback.hidden = true;
    feedback.textContent = "";
  };

  examplesBox.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-index]");
    if (!btn) return;
    const teks = contohList[Number(btn.dataset.index)] || "";
    textarea.value = teks;
    hideFeedback();
    onInputChange(teks);
    onSubmit(teks);
  });

  textarea.addEventListener("input", () => {
    hideFeedback();
    onInputChange(textarea.value);
  });

  clearBtn.addEventListener("click", () => {
    textarea.value = "";
    hideFeedback();
    onInputChange("");
    textarea.focus();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const teks = textarea.value.trim();
    if (!teks) {
      showFeedback("Ketik pertanyaan terlebih dahulu agar bisa diarahkan ke loket.", "warn");
      textarea.focus();
      return;
    }
    hideFeedback();
    submitBtn.disabled = true;
    submitBtn.textContent = "Mengantar...";
    try {
      await onSubmit(teks);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Antar ke loket";
    }
  });

  return { showFeedback, hideFeedback };
}
