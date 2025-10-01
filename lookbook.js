// Lookbook Interactions
document.addEventListener('DOMContentLoaded', () => {
    initLookbookFeatures();
});

function initLookbookFeatures() {
    // Initialize Gallery Lightbox
    initGalleryLightbox();
    
    // Initialize Scroll Animations
    initScrollAnimations();
    
    // Initialize Video Preview
    initVideoPreview();
    
    // Initialize Parallax Effects
    initParallax();
}

// Gallery Lightbox
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.querySelector('.lightbox-modal');
    const modalImg = modal.querySelector('img');
    const modalTitle = modal.querySelector('.modal-details h3');
    const modalDesc = modal.querySelector('.modal-details p');
    const closeBtn = modal.querySelector('.close-modal');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const details = item.querySelector('.item-details');
            
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modalTitle.textContent = details.querySelector('h3').textContent;
            modalDesc.textContent = details.querySelector('p').textContent;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    modal.addEventListener('click', e => {
        if (e.target === modal) closeLightbox();
    });

    function closeLightbox() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Scroll Animations
function initScrollAnimations() {
    const storyCards = document.querySelectorAll('.story-card');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    storyCards.forEach(card => observer.observe(card));
    galleryItems.forEach(item => observer.observe(item));
}

// Video Preview
function initVideoPreview() {
    const videoPreview = document.querySelector('.video-preview');
    const playBtn = videoPreview.querySelector('.play-btn');

    playBtn.addEventListener('click', () => {
        // Here you would typically initialize your video player
        // For this example, we'll just show an alert
        alert('Video player would start here!');
    });

    // Add hover effect
    videoPreview.addEventListener('mouseenter', () => {
        playBtn.style.transform = 'translate(-50%, -50%) scale(1.1)';
    });

    videoPreview.addEventListener('mouseleave', () => {
        playBtn.style.transform = 'translate(-50%, -50%) scale(1)';
    });
}

// Parallax Effects
function initParallax() {
    const heroImages = document.querySelectorAll('.gallery-column img');
    const storyImages = document.querySelectorAll('.story-image img');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        heroImages.forEach(img => {
            const parent = img.parentElement;
            const speed = 0.15;
            const offset = parent.offsetTop;
            img.style.transform = `translateY(${(scrolled - offset) * speed}px)`;
        });

        storyImages.forEach(img => {
            const parent = img.closest('.story-card');
            const speed = 0.1;
            const rect = parent.getBoundingClientRect();
            const offset = window.innerHeight - rect.top;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                img.style.transform = `translateY(${offset * speed}px)`;
            }
        });
    });
}

// Smooth Scroll for Navigation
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