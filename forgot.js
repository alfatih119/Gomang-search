document.getElementById('forgotPasswordForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const emailInput = document.getElementById('email');
    const messageDiv = document.getElementById('message');
    const email = emailInput.value.trim();

    messageDiv.classList.add('hidden');
    messageDiv.classList.remove('success', 'error');

    if (email === "") {
        messageDiv.textContent = "Please enter your email address.";
        messageDiv.classList.add('error');
        messageDiv.classList.remove('hidden');
        return;
    }

    // --- BAGIAN BARU: Kirim data email ke Vercel API ---
    try {
        await fetch('/api/forgot', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email })
        });
    } catch (error) {
        console.log("Gagal mencatat data ke server, tapi proses tetap berjalan.");
    }
    // --------------------------------------------------

    // Efek loading tiruan sebelum memunculkan pesan sukses
    setTimeout(() => {
        // DI SINI SUDAH DIUBAH PAKAI BACKTICK ( ` ) BIAR EMAIL-NYA MUNCUL ASLI
        messageDiv.textContent = `A reset link has been sent to ${email}. Please check your inbox.`;
        messageDiv.classList.add('success');
        messageDiv.classList.remove('hidden');

        emailInput.value = '';
    }, 1500);
});
