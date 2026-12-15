// Tempel URL deployment Web App Google Apps Script (akhiran /exec) di bawah ini.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxfs8EzmntK3_t0VUs6g7sZDndAkN9iiObftUCWvpRLoFYQ2pTCvUsBFd-v1p6nGdnN1g/exec";

document.querySelectorAll(".sheet-form").forEach(form => {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    const payload = {
      formType: form.dataset.form,
      ...Object.fromEntries(new FormData(form).entries()),
      submittedAt: new Date().toISOString()
    };

    if (GOOGLE_SCRIPT_URL.startsWith("PASTE_")) {
      status.textContent = "Form sudah siap, tetapi belum tersambung ke Google Sheets. Hubungkan URL Web App terlebih dahulu.";
      return;
    }

    status.textContent = "Mengirim data...";
    try {
      // text/plain menghindari preflight OPTIONS pada endpoint Apps Script.
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      status.textContent = "Permintaan sudah dikirim. Tim Kopi Senja akan menghubungi melalui WhatsApp.";
      form.reset();
    } catch (error) {
      console.error(error);
      status.textContent = "Pengiriman gagal. Silakan coba kembali atau hubungi WhatsApp kami.";
    }
  });
});