/* SOAL NO. 1 LOOPING PADA ARRAY
  ... (Komentar soal) ...
*/
var input = [
  [
    "0001",
    "Roman Alamsyah",
    "Bandar Lampung",
    "21/05/1989",
    "Membaca",
  ],
  ["0002", "Dika Sembiring", "Medan", "10/10/1992", "Bermain Gitar"],
  ["0003", "Winona", "Ambon", "25/12/1965", "Memasak"],
  ["0004", "Bintang Senjaya", "Martapura", "6/4/1970", "Berkebun"],
];

// Code kamu di sini, lakukan looping terhadap input di atas
function dataHandling(data) {
  var result = "";
  for (var i = 0; i < data.length; i++) {
    var item = data[i];

    // --- Modifikasi: Membuat struktur HTML untuk card ---
    // Kita ganti <br> dengan tag HTML yang lebih terstruktur
    result += '<div class="profile-card">';
    result +=
      '<p><span class="label">Nomor ID:</span> ' + item[0] + "</p>";
    result +=
      '<p><span class="label label-nama">' + // Class khusus untuk nama
      item[1] +
      "</span></p>";
    result +=
      '<p><span class="label">TTL:</span> ' +
      item[2] +
      " " +
      item[3] +
      "</p>";
    result +=
      '<p><span class="label">Hobi:</span> ' + item[4] + "</p>";
    result += "</div>";
    // --- Akhir Modifikasi ---
  }
  return result;
}

var jawaban1 = dataHandling(input); // =  Isikan outputnya di sini
document.getElementById("jawaban1").innerHTML = jawaban1;
