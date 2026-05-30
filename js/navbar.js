// =========================
// SELECT ELEMENTS
// =========================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const profileTrigger = document.getElementById("profileTrigger");
const dropdownMenu = document.getElementById("dropdownMenu");
const navbar = document.querySelector(".navbar");

// Notification Elements
const notifTrigger = document.getElementById("notifTrigger");
const notifDropdown = document.getElementById("notifDropdown");
const markReadBtn = document.querySelector(".mark-read");
const notifContent = document.querySelector(".notif-content");
const notifBadge = document.querySelector(".notification-icon .badge");

// Modal Elements
const authModal = document.getElementById("authModal");
const closeModalBtn = document.getElementById("closeModal");
const modalFormContainer = document.getElementById("modalFormContainer");

// =========================
// NAVBAR SCROLL EFFECT
// =========================
window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// =========================
// NOTIFICATION TOGGLE (ANIMASI NAIK & TURUN)
// =========================
if (notifTrigger && notifDropdown) {
    notifTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        
        const isOpen = notifDropdown.classList.contains("show");
        
        if (!isOpen) {
            // TUTUP PROFILE JIKA TERBUKA
            if (dropdownMenu) dropdownMenu.classList.remove("show");
            if (profileTrigger) profileTrigger.classList.remove("active");

            // MUNCULKAN (ANIMASI TURUN)
            notifDropdown.style.display = "block";
            // "Reflow" agar browser sadar elemen sudah block sebelum animasi jalan
            void notifDropdown.offsetWidth; 
            notifDropdown.classList.add("show");
        } else {
            // TUTUP (ANIMASI NAIK)
            notifDropdown.classList.remove("show");

            // TUNGGU ANIMASI SELESAI (0.3s) BARU DISPLAY NONE
            setTimeout(() => {
                if (!notifDropdown.classList.contains("show")) {
                    notifDropdown.style.display = "none";
                }
            }, 300); // Sesuaikan dengan durasi transition di CSS (0.3s)
        }
    });
}

// =========================
// MARK ALL AS READ (CLEAR NOTIF)
// =========================
if (markReadBtn && notifContent) {
    markReadBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Efek transisi menghilang
        notifContent.style.opacity = "0";
        notifContent.style.transition = "0.3s";
        
        setTimeout(() => {
            notifContent.innerHTML = `
                <div class="notif-empty" style="padding: 30px; text-align: center; color: #AAA; font-size: 13px;">
                    <p>No new notifications ✨</p>
                </div>
            `;
            notifContent.style.opacity = "1";
            
            // Sembunyikan badge merah
            if (notifBadge) notifBadge.style.display = "none";
        }, 300);
    });
}

// =========================
// PROFILE DROPDOWN TOGGLE
// =========================
if (profileTrigger && dropdownMenu) {
    profileTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        
        if (notifDropdown) notifDropdown.classList.remove("show");
        
        const isOpen = dropdownMenu.classList.toggle("show");
        if (isOpen) {
            profileTrigger.classList.add("active");
        } else {
            setTimeout(() => {
                if (!dropdownMenu.classList.contains("show")) {
                    profileTrigger.classList.remove("active");
                }
            }, 150);
        }
    });
}

// =========================
// HAMBURGER MENU (MOBILE)
// =========================
if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// =========================
// MODAL SYSTEM (LOGIN/REG)
// =========================
function openAuthModal(type) {
    if (!authModal || !modalFormContainer) return;

    let content = "";
    if (type === 'login') {
        content = `
            <h2>Selamat Datang!</h2>
            <input type="email" placeholder="Email" required>
            <input type="password" placeholder="Password" required>
            <button class="auth-btn">Masuk</button>
        `;
    } else if (type === 'register') {
        content = `
            <h2>Buat Akun Baru</h2>
            <input type="text" placeholder="Nama Lengkap" required>
            <input type="email" placeholder="Email" required>
            <input type="password" placeholder="Password" required>
            <button class="auth-btn">Daftar Sekarang</button>
        `;
    }

    modalFormContainer.innerHTML = content;
    authModal.classList.add("show");
    
    if (dropdownMenu) dropdownMenu.classList.remove("show");
    if (notifDropdown) notifDropdown.classList.remove("show");
    setTimeout(() => {
        if (profileTrigger) profileTrigger.classList.remove("active");
    }, 150);
}

document.addEventListener("click", (e) => {
    const item = e.target.closest(".dropdown-item");
    if (!item) return;

    const text = item.textContent.trim().toLowerCase();
    if (text === "login") {
        e.preventDefault();
        openAuthModal('login');
    } else if (text === "register") {
        e.preventDefault();
        openAuthModal('register');
    }
});

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
        authModal.classList.remove("show");
    });
}

// =========================
// CLOSE ON CLICK OUTSIDE
// =========================
window.addEventListener("click", (e) => {
    if (authModal && e.target === authModal) {
        authModal.classList.remove("show");
    }

    if (dropdownMenu && dropdownMenu.classList.contains("show")) {
        if (!profileTrigger.contains(e.target) && !dropdownMenu.contains(e.target)) {
            dropdownMenu.classList.remove("show");
            setTimeout(() => {
                profileTrigger.classList.remove("active");
            }, 150);
        }
    }

    if (notifDropdown && notifDropdown.classList.contains("show")) {
        if (!notifTrigger.contains(e.target) && !notifDropdown.contains(e.target)) {
            notifDropdown.classList.remove("show");
        }
    }

    if (navLinks && navLinks.classList.contains("active")) {
        if (hamburger && !hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove("active");
        }
    }
});

console.log("Feelio System Ready: Scroll, Profile, and Notif with Animation Fixed! ✨");