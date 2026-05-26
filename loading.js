document.addEventListener("DOMContentLoaded", function() {
    const loadingOverlay = document.getElementById('loading-overlay');

    const delayTime = 3000; // Waktu loading (3000 milidetik = 3 detik)

    setTimeout(function() {
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        }
    }, delayTime); // DI SINI SUDAH DIUBAH PAKAI KOMA ( , ) AGAR BERJALAN LANCAR
});