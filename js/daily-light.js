/**
 * FILE: daily-light.js
 * Deskripsi: Logika untuk Fortune Cookie, Pop-up, dan Pembatasan Harian (Mode Testing)
 */

let selectedQuote = "";

/**
 * Fungsi Pembantu: Mengecek apakah user boleh memilih kuki hari ini
 * UNTUK TESTING: Fungsi ini dibuat selalu mengembalikan 'true'
 */
function canPickCookie() {
    /* --- MODE TESTING AKTIF ---
       Hapus komentar (//) di bawah ini nanti jika sudah ingin mengaktifkan fitur 1x sehari
    */
    // const lastPickDate = localStorage.getItem('lastFortunePick');
    // const today = new Date().toDateString(); 
    // return lastPickDate !== today;

    return true; // Selalu true agar bisa di-refresh terus saat testing
}

/**
 * Inisialisasi saat halaman pertama kali dimuat
 */
document.addEventListener('DOMContentLoaded', () => {
    // Mengecek status kuki saat web dibuka
    if (!canPickCookie()) {
        lockCookies();
    }
});

/**
 * Fungsi untuk mengunci kuki secara visual (Pudar & Tidak bisa diklik)
 */
function lockCookies() {
    const grid = document.querySelector('.cookies-grid');
    const instruction = document.querySelector('.choose-instruction');
    
    if (grid) {
        grid.style.opacity = "0.5";
        grid.style.pointerEvents = "none"; // Mematikan fungsi klik
    }
    if (instruction) {
        // Pesan pendek dan hangat
        instruction.innerText = "You've got your daily light. See you tomorrow! ✨";
    }
}

/**
 * Fungsi untuk membuka Pop-up Fortune Cookie
 */
function openPopup(quote) {
    // Validasi: Jika sudah ambil hari ini (di luar mode testing)
    if (!canPickCookie()) {
        alert("You've got your daily light. See you tomorrow! ✨");
        return;
    }

    selectedQuote = quote;
    const popup = document.getElementById('quote-popup');
    const popupText = document.getElementById('popup-text');
    const popupContent = popup.querySelector('.popup-content');
    
    if (popupText) {
        popupText.innerText = `"${quote}"`;
    }
    
    // Animasi muncul
    popupContent.classList.remove('closing');
    popup.classList.remove('hidden');
    
    // Force reflow agar animasi CSS berjalan mulus
    void popupContent.offsetWidth; 
}

/**
 * Fungsi untuk menutup Pop-up dengan efek Smooth (Mirror Out)
 */
function closePopup() {
    const popup = document.getElementById('quote-popup');
    const popupContent = popup.querySelector('.popup-content');

    // Tambahkan class animasi keluar
    popupContent.classList.add('closing');
    
    // Fade out overlay
    popup.style.opacity = '0';
    popup.style.transition = 'opacity 0.4s ease';

    // Tunggu animasi selesai baru sembunyikan total
    setTimeout(() => {
        popup.classList.add('hidden');
        popup.style.opacity = ''; 
        popupContent.classList.remove('closing');
    }, 400);
}

/**
 * Fungsi untuk menyimpan Quote dan memunculkan Result Section (Mascot)
 */
function saveQuote() {
    const resultSection = document.getElementById('result-section');
    const finalQuoteText = document.getElementById('final-quote-text');
    
    if (!finalQuoteText || !resultSection) return;

    /* --- MODE TESTING AKTIF ---
       Baris di bawah ini dimatikan agar tidak mengunci secara permanen di browser saat tes.
       Aktifkan kembali (hapus //) jika sudah siap publish.
    */
    // localStorage.setItem('lastFortunePick', new Date().toDateString());

    finalQuoteText.innerText = `"${selectedQuote}"`;
    
    // Tutup popup terlebih dahulu
    closePopup();
    
    // Panggil efek kunci (visual saja selama mode testing)
    lockCookies();
    
    // Munculkan Result Section dengan scroll smooth
    setTimeout(() => {
        resultSection.classList.remove('hidden');
        resultSection.style.display = 'flex';

        // Refresh icon feather agar muncul di section baru
        if (typeof feather !== 'undefined') {
            feather.replace();
        }

        resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 500);
}