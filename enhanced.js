// Premium Animations and Interactions
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true
    });

    // Remove loading class
    setTimeout(() => {
        document.body.classList.remove('loading');
    }, 1000);

    // Hero Slider
    initHeroSlider();
    
    // Smooth Scroll
    initSmoothScroll();
    
    // Parallax Effects
    initParallax();
});

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Show first slide
    showSlide(0);
    
    // Auto advance slides
    setInterval(nextSlide, 5000);
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Parallax Effects
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax for hero section
        document.querySelectorAll('.hero-slide').forEach(slide => {
            const speed = 0.5;
            slide.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Parallax for collection cards
        document.querySelectorAll('.collection-card').forEach(card => {
            const rect = card.getBoundingClientRect();
            const speed = 0.1;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yOffset = (window.innerHeight - rect.top) * speed;
                card.style.transform = `translateY(${yOffset}px)`;
            }
        });
    });
}

// Header Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const header = document.querySelector('.site-header');
    
    if (currentScroll <= 0) {
        header.classList.remove('scrolled-up');
        header.classList.remove('scrolled-down');
        return;
    }
    
    if (currentScroll > lastScroll && !header.classList.contains('scrolled-down')) {
        header.classList.remove('scrolled-up');
        header.classList.add('scrolled-down');
    } else if (currentScroll < lastScroll && !header.classList.contains('scrolled-up')) {
        header.classList.remove('scrolled-down');
        header.classList.add('scrolled-up');
    }
    
    lastScroll = currentScroll;
});