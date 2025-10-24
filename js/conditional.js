var form = document.getElementById("formConditional");
var jawaban = document.getElementById("jawaban");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  /*
    ATURAN PERMAINAN
    // Output untuk Input nama = '' dan peran = ''
    // => "Nama harus diisi!"

    //Output untuk input jika nama != '' dan peran = ''
    // => "Halo Mikael, Pilih peranmu untuk memulai game!"

    //Output untuk Input jika nama != '' dan peran 'Penyihir'
    // => "Selamat datang di Dunia Werewolf, Nina"
    // => "Halo Penyihir Nina, kamu dapat melihat siapa yang menjadi Werewolf!"

    //Output untuk Input jika nama != '' dan peran 'Werewolf'
    // => "Selamat datang di Dunia Werewolf, Danu"
    // "Halo Werewolf Danu, kamu dapat memilih siapa yang akan kamu makan malam ini!"

    //Output untuk Input jika nama != '' dan peran 'Rakjel'
    // => "Selamat datang di Dunia Werewolf, Zero"
    // => "Halo Rakjel Zero, Kamu menjadi rakyat jelata "

    PETUNJUK MENGERJAKAN
    1. Buat Kondisional agar output dari konsol sesuai yang diharapkan
    2. masukkan lah jawaban dari kondisi yang diberikan oleh User ke dalam variabel jawabanKonsol
  */

  // Tuliskan Code kamu di sini
  var name = document.getElementById("name").value;
  var role = document.getElementById("role").value;
  // buatlah kondisional berdasarkan dua variabel di atas yaitu name dan role, ketentuannya dapat dibaca di atas
  var jawabanKonsol; // = jawaban dari kondisional di-assign di sini

  if (name === "") {
    jawabanKonsol = "Nama harus diisi!";
  } else if (role === "") {
    jawabanKonsol =
      "Halo " + name + ", Pilih peranmu untuk memulai game!";
  } else {
    var selamatDatang = "Selamat datang di Dunia Werewolf, " + name;

    // Mengubah peran menjadi case-insensitive (misal: "penyihir" atau "Penyihir" akan diterima)
    var roleLower = role.toLowerCase();

    if (roleLower === "penyihir") {
      jawabanKonsol =
        selamatDatang +
        "<br>" +
        "Halo Penyihir " +
        name +
        ", kamu dapat melihat siapa yang menjadi Werewolf!";
    } else if (roleLower === "werewolf") {
      jawabanKonsol =
        selamatDatang +
        "<br>" +
        "Halo Werewolf " +
        name +
        ", kamu dapat memilih siapa yang akan kamu makan malam ini!";
    } else if (roleLower === "rakjel") {
      jawabanKonsol =
        selamatDatang +
        "<br>" +
        "Halo Rakjel " +
        name +
        ", Kamu menjadi rakyat jelata ";
    } else {
      jawabanKonsol =
        selamatDatang +
        "<br>" +
        "Halo " +
        name +
        ", peran '" +
        role +
        "' tidak ada. Silakan pilih peran Penyihir, Werewolf, atau Rakjel.";
    }
  }
  // Code Sampai sini
  jawaban.innerHTML = jawabanKonsol;
});
