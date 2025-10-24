// Menunggu sampai seluruh konten HTML dimuat
document.addEventListener("DOMContentLoaded", function () {
  // Teks yang ingin ditampilkan
  const textToType = "Selamat Datang di Petualangan JavaScript!";

  // Elemen H1 tempat teks akan muncul
  const targetElement = document.getElementById("welcome-text");

  let charIndex = 0; // Index karakter yang sedang diketik
  let isDeleting = false; // Status apakah sedang menghapus
  let typingSpeed = 100; // Kecepatan mengetik (ms)
  let pauseTime = 2000; // Waktu jeda setelah selesai mengetik

  function typeWriter() {
    // Ambil teks saat ini di H1
    let currentText = targetElement.innerHTML;

    if (isDeleting) {
      // Proses Menghapus
      targetElement.innerHTML = currentText.substring(
        0,
        currentText.length - 1
      );
      charIndex--;
    } else {
      // Proses Mengetik
      targetElement.innerHTML = textToType.substring(
        0,
        charIndex + 1
      );
      charIndex++;
    }

    // Cek kondisi
    if (!isDeleting && charIndex === textToType.length) {
      // Selesai mengetik, jeda sebentar lalu mulai hapus
      isDeleting = true;
      setTimeout(typeWriter, pauseTime); // Jeda
    } else if (isDeleting && charIndex === 0) {
      // Selesai menghapus, mulai ketik lagi
      isDeleting = false;
      setTimeout(typeWriter, typingSpeed);
    } else {
      // Lanjutkan mengetik/menghapus
      let currentSpeed = isDeleting ? typingSpeed / 2 : typingSpeed;
      setTimeout(typeWriter, currentSpeed);
    }
  }

  // Mulai animasi
  setTimeout(typeWriter, typingSpeed);
});
