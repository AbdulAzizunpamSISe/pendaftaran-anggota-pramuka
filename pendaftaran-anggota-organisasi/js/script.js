document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formPendaftaran");
  const namaInput = document.getElementById("namaLengkap");
  const nimInput = document.getElementById("nim");
  const emailInput = document.getElementById("email");
  const prodiInput = document.getElementById("prodi");
  const alasanInput = document.getElementById("alasan");

  const errorNama = document.getElementById("errorNama");
  const errorNim = document.getElementById("errorNim");
  const errorEmail = document.getElementById("errorEmail");
  const errorProdi = document.getElementById("errorProdi");
  const errorAlasan = document.getElementById("errorAlasan");

  const notifBox = document.getElementById("notifikasiBox");
  const summaryBox = document.getElementById("ringkasanPendaftar");
  const daftarTercatat = document.getElementById("daftarTercatat");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    if (message) {
      inputEl.classList.add("invalid");
      return false;
    }
    inputEl.classList.remove("invalid");
    return true;
  }

  function validateForm() {
    const namaVal = namaInput.value.trim();
    const nimVal = nimInput.value.trim();
    const emailVal = emailInput.value.trim();
    const prodiVal = prodiInput.value.trim();
    const alasanVal = alasanInput.value.trim();

    const isNamaValid = setFieldError(
      namaInput,
      errorNama,
      namaVal ? "" : "Nama lengkap wajib diisi."
    );

    const isNimValid = setFieldError(
      nimInput,
      errorNim,
      nimVal ? "" : "NIM wajib diisi."
    );

    let emailMessage = "";
    if (!emailVal) {
      emailMessage = "Email wajib diisi.";
    } else if (!emailRegex.test(emailVal)) {
      emailMessage = "Format email tidak valid (contoh: nama@email.com).";
    }
    const isEmailValid = setFieldError(emailInput, errorEmail, emailMessage);

    const isProdiValid = setFieldError(
      prodiInput,
      errorProdi,
      prodiVal ? "" : "Silakan pilih program studi."
    );

    const isAlasanValid = setFieldError(
      alasanInput,
      errorAlasan,
      alasanVal ? "" : "Alasan bergabung wajib diisi."
    );

    return isNamaValid && isNimValid && isEmailValid && isProdiValid && isAlasanValid;
  }

  [namaInput, nimInput, emailInput, prodiInput, alasanInput].forEach(function (el) {
    el.addEventListener("input", validateForm);
    el.addEventListener("change", validateForm);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const valid = validateForm();
    if (!valid) {
      notifBox.textContent =
        "Pendaftaran belum dapat dikirim. Silakan lengkapi kolom wajib dan periksa format email.";
      notifBox.className = "notification-box is-error";
      return;
    }

    const dataPendaftar = {
      nama: namaInput.value.trim(),
      nim: nimInput.value.trim(),
      email: emailInput.value.trim(),
      prodi: prodiInput.value.trim(),
      alasan: alasanInput.value.trim()
    };

    notifBox.textContent = `Salam Pramuka! Pendaftaran calon anggota atas nama ${dataPendaftar.nama} (${dataPendaftar.nim}) dari Program Studi ${dataPendaftar.prodi} berhasil dikirim.`;
    notifBox.className = "notification-box is-success";

    const item = document.createElement("li");
    item.textContent = `${dataPendaftar.nama} — NIM: ${dataPendaftar.nim} — ${dataPendaftar.prodi} (${dataPendaftar.email})`;
    daftarTercatat.appendChild(item);
    summaryBox.hidden = false;

    form.reset();
    [namaInput, nimInput, emailInput, prodiInput, alasanInput].forEach(function (el) {
      el.classList.remove("invalid");
    });
  });
});