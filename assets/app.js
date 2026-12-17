document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#pin-form");
  const input = document.querySelector("#pin-input");
  const feedback = document.querySelector("#pin-feedback");

  if (!form || !input || !feedback) return;

  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 6);
    feedback.replaceChildren();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isInvalid = input.value.length !== 6;
    const message = isInvalid
      ? "Masukkan 6 digit angka untuk mencoba simulasi masuk."
      : "Login ini hanya simulasi dan tidak memverifikasi akun nyata. Gunakan tombol Buka QRIS di atas untuk langsung mencoba pemindai.";
    const notice = document.createElement("p");
    notice.setAttribute("role", isInvalid ? "alert" : "status");
    notice.className = isInvalid
      ? "rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
      : "rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-medium text-sky-900";
    notice.textContent = message;
    feedback.replaceChildren(notice);
  });
});
