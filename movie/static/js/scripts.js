// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 100) {
        header.classList.add('bg-zinc-900/95', 'backdrop-blur-sm');
        header.classList.remove('bg-transparent');
    } else {
        header.classList.remove('bg-zinc-900/95', 'backdrop-blur-sm');
        header.classList.add('bg-transparent');
    }
});

// Search Toggle
document.querySelector('.search-btn').addEventListener('click', () => {
    document.querySelector('.search-container').classList.toggle('hidden');
});

// Back to Top Button
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('hidden', window.scrollY < 500);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for fade-up animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.animate-fade-up').forEach(el => {
    el.classList.add('opacity-0', 'translate-y-10');
    observer.observe(el);
});

// Handle card hover effects
document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Initialize Glide.js for carousels (install glide.js first)
new Glide('.glide', {
    type: 'carousel',
    perView: 6,
    gap: 24,
    breakpoints: {
        1536: { perView: 5 },
        1280: { perView: 4 },
        1024: { perView: 3 },
        768: { perView: 2 },
        640: { perView: 1 }
    }
}).mount();

AOS.init({
    duration: 800,
    once: true,
    offset: 120
});