// Data awal: Membuat array dengan angka acak
let angka = [15, 8, 23, 4, 42, 16, 23, 7, 10];
console.log("Array asli:", angka);

// 1. Buat array isinya angka acak (Sudah dibuat di atas)

// 2. Urutkan nilainya dari terbesar ke terkecil (Descending)
// Menggunakan .slice() agar array asli tidak berubah saat diurutkan
let terbesarKeTerkecil = angka.slice().sort(function(a, b) {
    return b - a;
});
console.log("2. Terbesar ke terkecil:", terbesarKeTerkecil);

// 3. Urutkan nilainya dari terkecil ke terbesar (Ascending)
let terkecilKeTerbesar = angka.slice().sort(function(a, b) {
    return a - b;
});
console.log("3. Terkecil ke terbesar:", terkecilKeTerbesar);

// 4. Jumlahkan nilai semua yang ada di dalam array
let totalJumlah = angka.reduce(function(akumulator, nilaiSaatIni) {
    return akumulator + nilaiSaatIni;
}, 0);
console.log("4. Jumlah total nilai dalam array:", totalJumlah);

// 5. Tampilkan angka dalam array jika bilangan genap (mengabaikan bilangan ganjil)
console.log("5. Angka bilangan genap saja:");
angka.forEach(function(n) {
    if (n % 2 === 0) {
        console.log(n);
    }
});

// 6. Tampilkan angka dalam array jika bilangan ganjil (mengabaikan bilangan genap)
console.log("6. Angka bilangan ganjil saja:");
angka.forEach(function(n) {
    if (n % 2 !== 0) {
        console.log(n);
    }
});

// 7. Cari nilai terbesar (Maximum) di dalam array
let nilaiMaksimum = Math.max(...angka);
console.log("7. Nilai terbesar di dalam array:", nilaiMaksimum);

// 8. Cari nilai terkecil (Minimum) di dalam array
let nilaiMinimum = Math.min(...angka);
console.log("8. Nilai terkecil di dalam array:", nilaiMinimum);