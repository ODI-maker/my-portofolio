// 1. Efek navbar berubah saat di-scroll
const header = document.querySelector('header');

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        header.style.borderBottom = '1px solid #fcd116';
    } else {
        header.style.borderBottom = '1px solid #0f172a';
    }
});

// 2. Efek fade in saat scroll (Intersection Observer)
// Exclude #hero karena langsung visible saat load
const sections = document.querySelectorAll('section:not(#hero)');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.05,
    rootMargin: '-60px 0px 0px 0px'
});

sections.forEach(function (section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    section.style.position = 'relative';   // ← tambah ini
    section.style.zIndex = '1';            // ← dan ini
    observer.observe(section);
});

// 3. Logika Navigasi Tombol Titik Tiga (Mobile Hamburger Menu)
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');

if (menuToggle && navMenu) {
// Fungsi untuk buka/tutup menu saat tombol titik tiga diklik
menuToggle.addEventListener('click', function () {
    navMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', navMenu.classList.contains('active'));
});

// Fungsi agar menu otomatis menutup setelah kita mengklik salah satu tujuan (About, Skill, dll)
navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        navMenu.classList.remove('active');
    });
});
}

// Lightbox sertifikat: klik gambar untuk lihat ukuran penuh
const lightbox = document.getElementById('lightbox');

if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const lightboxTitle = document.getElementById('lightbox-title');

    document.querySelectorAll('#certificates img').forEach(function (img) {
        img.addEventListener('click', function () {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxTitle.textContent = img.alt;
            lightbox.showModal();
        });
    });

    document.getElementById('lightbox-close').addEventListener('click', function () {
        lightbox.close();
    });

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            lightbox.close();
        }
    });
}

// Angka 88 menyala saat foto diketuk (HP) / diklik
const heroPhoto = document.querySelector('.hero-photo-wrap');
const heroNumber = document.querySelector('.hero-number');

if (heroPhoto && heroNumber) {
    heroPhoto.addEventListener('click', function () {
        heroNumber.classList.toggle('menyala');
    });
}