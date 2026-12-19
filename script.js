
// Tombol pendaftaran kelas
const tombolDaftar = document.getElementById("signupButton");
const tombolKelas = document.getElementById("courseButton");

// Fungsi untuk mendaftar kelas
function daftarKelas() {
    let nama = prompt("Masukkan nama lengkap:");

    if (nama === null) {
        return;
    }

    nama = nama.trim();

    if (nama === "") {
        alert("Nama harus diisi terlebih dahulu.");
        return;
    }

    let pilihan = prompt(
        "Pilih kelas olahraga:\n" +
        "1. Fitness\n" +
        "2. Yoga\n" +
        "3. Zumba\n" +
        "4. Cardio\n\n" +
        "Masukkan nomor pilihan:"
    );

    if (pilihan === null) {
        return;
    }

    const daftarPilihan = {
        "1": "Fitness",
        "2": "Yoga",
        "3": "Zumba",
        "4": "Cardio"
    };

    if (!daftarPilihan[pilihan]) {
        alert("Pilihan kelas tidak tersedia.");
        return;
    }

    alert(
        "Pendaftaran berhasil!\n\n" +
        "Nama: " + nama +
        "\nKelas: " + daftarPilihan[pilihan] +
        "\n\nTerima kasih telah memilih FitClass."
    );
}

// Event tombol daftar kelas
tombolDaftar.addEventListener("click", function(event) {
    event.preventDefault();
    daftarKelas();
});

tombolKelas.addEventListener("click", function(event) {
    event.preventDefault();
    daftarKelas();
});


// Tombol pemilihan package
const tombolPaket = document.querySelectorAll(".pilih-paket");

tombolPaket.forEach(function(tombol) {
    tombol.addEventListener("click", function() {

        const namaPaket = this.getAttribute("data-package");

        const konfirmasi = confirm(
            "Kamu memilih " + namaPaket +
            ".\nLanjutkan pendaftaran?"
        );

        if (konfirmasi) {
            alert(
                "Pilihan paket berhasil!\n" +
                "Paket: " + namaPaket +
                "\n\nSilakan lanjutkan proses pendaftaran."
            );
        }
    });
});
