/* ==========================================
    FEELIO HOME SCRIPT - ENERGETIC SCROLL
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Feelio Home Engine Started! 🚀");

    // --- 1. LOGIKA REVEAL ON SCROLL ---
    // Mengatur agar elemen muncul saat di-scroll
    const revealOptions = {
        threshold: 0.20,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // Log khusus saat bagian quote terlihat
                if(entry.target.classList.contains('quote-container')) {
                    console.log("Motivation loading... ✨");
                }
            } else {
                // Hapus jika ingin animasi berulang setiap di-scroll
                entry.target.classList.remove("active");
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach(el => revealObserver.observe(el));


    // --- 2. LOGIKA AUTO-SLIDER QUOTE ---
    const quotes = document.querySelectorAll(".quote-item");
    let currentIdx = 0;

    function rotateQuotes() {
        if (quotes.length <= 1) return;

        // 1. Hilangkan class active dari kutipan yang sekarang
        quotes[currentIdx].classList.remove("active");

        // 2. Hitung index kutipan berikutnya
        currentIdx = (currentIdx + 1) % quotes.length;

        // 3. Tambahkan class active ke kutipan baru
        // Kita beri sedikit delay 50ms agar browser sempat memproses reset animasi
        setTimeout(() => {
            quotes[currentIdx].classList.add("active");
        }, 50);
    }

    // Jalankan slider otomatis setiap 4 detik (4000ms)
    let quoteInterval;
    if (quotes.length > 1) {
        quoteInterval = setInterval(rotateQuotes, 4000);
    }


    // --- 3. SMOOTH SCROLL ---
    // Menghaluskan pergerakan saat klik link menu (sauce: Feelio UX)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});