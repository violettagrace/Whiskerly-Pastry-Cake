function hitungTotal() {
    // Mengambil elemen <select> dengan id "menu"
    // document.getElementById() = fungsi untuk mengambil elemen HTML berdasarkan id
    let menuSelect = document.getElementById("menu");

    // Mengambil nilai input quantity (qty) dari elemen dengan id "qty"
    // .value = mengambil nilai yang diketik user
    // parseInt() = mengubah teks/STRING menjadi ANGKA bulat
    let qty = parseInt(document.getElementById("qty").value);

    // Menyiapkan variabel total untuk menampung hasil akhir perhitungan
    let total = 0;

    // Validasi untuk memastikan user memasukkan angka yang benar
    // isNaN() = fungsi untuk mengecek apakah nilai BUKAN angka
    // qty < 1 = memastikan jumlah minimal adalah 1
    if (isNaN(qty) || qty < 1) {
        alert("Please enter a valid quantity!"); // alert() = menampilkan popup pesan ke user
        return; // return = menghentikan fungsi agar tidak lanjut menghitung
    }

    // Melakukan perulangan untuk membaca semua <option> di dalam <select>
    // "for (let option of menuSelect.options)" = looping tiap pilihan menu
    for (let option of menuSelect.options) {

        // Mengecek apakah option tersebut dipilih user
        // .selected = properti boolean (true/false) untuk mengetahui apakah suatu option sedang dipilih
        if (option.selected) {

            // Menambahkan hasil perhitungan ke total:
            // option.value = harga yang disimpan di attribute value
            // parseInt() = mengubah harga (string) menjadi angka
            // qty = jumlah yang dimasukkan user
            total += parseInt(option.value) * qty;
        }
    }

    // Menampilkan hasil total ke elemen yang memiliki id "total"
    // innerHTML = mengganti isi HTML dari elemen tersebut
    document.getElementById("total").innerHTML =
        "Rp " + total.toLocaleString("id-ID"); 
        // toLocaleString("id-ID") = memformat angka agar sesuai format Indonesia (contoh: 10,000 → 10.000)
}

