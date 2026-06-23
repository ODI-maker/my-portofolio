// 1. Efek navbar berubah saat di-scroll
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.style.borderBottom = '1px solid #fcd116';
    } else {
        header.style.borderBottom = '1px solid #0f172a';
    }
});

// 2. Efek fade in saat scroll (Intersection Observer)
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

sections.forEach(function (section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// 1. Efek navbar berubah saat di-scroll
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.style.borderBottom = '1px solid #fcd116';
    } else {
        header.style.borderBottom = '1px solid #0f172a';
    }
});

// 2. Efek fade in saat scroll (Intersection Observer)
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

sections.forEach(function (section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});