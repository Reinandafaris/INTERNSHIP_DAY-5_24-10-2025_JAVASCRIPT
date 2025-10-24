// Contoh untuk melakukan looping dengan for
var jawabanContoh = "";
for (var i = 0; i < 5; i++) {
  jawabanContoh += "ini adalah angka ke: " + [i] + "<br>";
}
// Driver Code
document.getElementById("example").innerHTML = jawabanContoh;

// Soal No. 1 Looping menggunakan While
/*
  Pada tugas ini kamu diminta untuk melakukan looping dalam JavaScript dengan menggunakan syntax while. Untuk membuat tantangan ini
  lebih menarik,kamu juga diminta untuk membuat suatu looping yang menghitung maju dan menghitung mundur.

  OUTPUT :

  LOOPING PERTAMA
  2 - I love coding
  ...
  LOOPING KEDUA
  20 - I will become web developer
  ...
*/
var jawaban1 = "";
// Code kamu di sini, lakukan looping dengan while

// LOOPING PERTAMA (Maju)
// Menambahkan tag <strong> agar bisa di-style oleh CSS
jawaban1 += "<strong>LOOPING PERTAMA</strong><br>";
var i = 2;
while (i <= 20) {
  jawaban1 += i + " - I love coding<br>";
  i += 2;
}

// Menambahkan spasi antar looping
jawaban1 += "<br>";

// LOOPING KEDUA (Mundur)
jawaban1 += "<strong>LOOPING KEDUA</strong><br>";
var j = 20;
while (j >= 2) {
  jawaban1 += j + " - I will become web developer<br>";
  j -= 2;
}

// Driver Code, Jangan diganggu !
document.getElementById("jawaban1").innerHTML = jawaban1;
