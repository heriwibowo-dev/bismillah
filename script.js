// --- 0. Fungsionalitas Header & Scroll-to-Top ---
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    // 1. Logika Header Shadow
    if (window.scrollY > 50) { 
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // 2. Logika Tombol Scroll-to-Top
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});


// --- 1. Fungsionalitas Dark/Light Mode Toggle ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        themeToggle.classList.remove('fa-moon');
        themeToggle.classList.add('fa-sun');
    } else {
        themeToggle.classList.remove('fa-sun');
        themeToggle.classList.add('fa-moon');
    }
});

// --- 2. Fungsionalitas Menu Hamburger Mobile ---
const menuToggle = document.getElementById('menu-toggle');
const navLinksMenu = document.getElementById('nav-links-menu');

menuToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Mencegah klik menyebar ke window
    navLinksMenu.classList.toggle('active');
});

// Menutup menu mobile setelah link di-klik (untuk anchor links)
navLinksMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinksMenu.classList.contains('active')) {
            navLinksMenu.classList.remove('active');
        }
    });
});


// --- 3. Fungsionalitas Animasi On-Scroll ---
const animateElements = document.querySelectorAll('.animate-on-scroll-target');
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);
animateElements.forEach(element => {
    observer.observe(element);
});


// --- 4. Fungsionalitas Pilihan Bahasa ---
const langToggle = document.getElementById('lang-toggle');
const langDropdown = document.getElementById('lang-dropdown');
const langOptions = document.querySelectorAll('.lang-option');
const langMenu = document.querySelector('.lang-menu');

// Toggle dropdown
langToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('active');
});

// Klik di luar dropdown atau menu mobile untuk menutup
window.addEventListener('click', (e) => {
    // Menutup dropdown bahasa
    if (langMenu.classList.contains('active') && !langMenu.contains(e.target)) {
        langMenu.classList.remove('active');
    }
    
    // Menutup menu mobile
    if (navLinksMenu.classList.contains('active') && !navLinksMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinksMenu.classList.remove('active');
    }
});

// Mengambil semua elemen yang bisa diterjemahkan
const translatableElements = document.querySelectorAll('[data-lang-id]');
const placeholderElements = document.querySelectorAll('[data-lang-placeholder-id]');

// Fungsi untuk mengganti bahasa
const setLanguage = (lang) => {
    // 1. Ganti teks biasa
    translatableElements.forEach(el => {
        const text = el.getAttribute(`data-lang-${lang}`);
        if (text) {
            el.innerText = text;
        }
    });

    // 2. Ganti placeholder di form
    placeholderElements.forEach(el => {
        const placeholderText = el.getAttribute(`data-lang-placeholder-${lang}`);
        if (placeholderText) {
            el.placeholder = placeholderText;
        }
    });

    // 3. Set atribut 'lang' di HTML untuk aksesibilitas
    document.documentElement.lang = lang;
};

// Tambahkan listener ke setiap pilihan bahasa
langOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedLang = e.target.getAttribute('data-lang');
        setLanguage(selectedLang);
        langMenu.classList.remove('active');
    });
});