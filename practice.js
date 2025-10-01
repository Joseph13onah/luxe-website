// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.style.opacity = '0');
        slides[index].style.opacity = '1';
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Initialize first slide
    showSlide(0);

    // Change slide every 7 seconds
    setInterval(nextSlide, 7000);
}

// Reveal animations on scroll
function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal-fade, .reveal-slide-up');
    
    function revealOnScroll() {
        reveals.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
    initRevealAnimations();
});
(function(){
    const toggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const stored = localStorage.getItem('theme');

    const apply = (isDark) => {
        document.body.classList[isDark ? 'add' : 'remove']('dark');
        if(toggle) {
            toggle.setAttribute('aria-pressed', isDark.toString());
            const icon = toggle.querySelector('.theme-icon');
            if(icon) icon.textContent = isDark ? '☀️' : '🌙';
        }
    };

    // Initialize
    const initialDark = stored ? stored === 'dark' : prefersDark;
    apply(initialDark);

    if(toggle) {
        toggle.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            apply(isDark);
        });
    }
})();

// Initialize all DOM-dependent features
document.addEventListener('DOMContentLoaded', () => {
    // Progress bar
    document.documentElement.classList.add('js');
    document.body.insertAdjacentHTML('afterbegin', '<div class="scroll-progress"></div>');

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.documentElement.style.setProperty('--scroll', scrolled + '%');
    });

    // Scroll reveal
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    reveals.forEach((el, i) => {
        const delay = (i % 6) * 60;
        el.style.setProperty('--delay', delay + 'ms');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));

    // Enhanced Size Guide Modal
    const sizeGuide = document.querySelector('#size-guide');
    if(sizeGuide) {
        const sizeGuideBtn = document.querySelector('#size-guide-btn');
        const sizeGuideClose = sizeGuide.querySelector('.modal-close');
        const sizeGuideOverlay = sizeGuide.querySelector('.modal-overlay');
        const sizeTabs = sizeGuide.querySelectorAll('.size-guide-tab');
        const sizeContents = sizeGuide.querySelectorAll('.size-guide-content');

        // Toggle modal visibility
        function toggleSizeGuide() {
            const isHidden = sizeGuide.getAttribute('aria-hidden') === 'true';
            sizeGuide.setAttribute('aria-hidden', !isHidden);
            document.body.style.overflow = isHidden ? 'hidden' : '';

            // Reset to first tab when opening
            if (!isHidden && sizeTabs.length) {
                switchTab({ target: sizeTabs[0] });
            }
        }

        // Switch between tabs
        function switchTab(event) {
            const targetTab = event.target.dataset.tab;
            
            // Update tab buttons
            sizeTabs.forEach(tab => {
                tab.classList.toggle('active', tab.dataset.tab === targetTab);
            });
            
            // Update content sections with smooth transition
            sizeContents.forEach(content => {
                if(content.dataset.content === targetTab) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        }

        // Event Listeners
        if(sizeGuideBtn) {
            sizeGuideBtn.addEventListener('click', toggleSizeGuide);
        }
        if(sizeGuideClose) {
            sizeGuideClose.addEventListener('click', toggleSizeGuide);
        }
        if(sizeGuideOverlay) {
            sizeGuideOverlay.addEventListener('click', toggleSizeGuide);
        }

        // Tab switching
        sizeTabs.forEach(tab => {
            tab.addEventListener('click', switchTab);
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && sizeGuide.getAttribute('aria-hidden') === 'false') {
                toggleSizeGuide();
            }
        });
    }

    // Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    if(lightbox) {
        const lightboxImg = lightbox.querySelector('.lightbox-inner img');
        const closeBtn = lightbox.querySelector('.lightbox-close');

        function openLightbox(src, alt) {
            lightboxImg.src = src;
            lightboxImg.alt = alt || '';
            lightbox.setAttribute('aria-hidden', 'false');
            closeBtn?.focus();
        }

        function closeLightbox() {
            lightbox.setAttribute('aria-hidden', 'true');
            lightboxImg.src = '';
        }

        document.querySelectorAll('.grid img').forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                const src = img.getAttribute('data-full') || img.src;
                openLightbox(src, img.alt);
            });
        });

        closeBtn?.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if(e.target === lightbox) closeLightbox();
        });
    }

    // CTA button handling
    const cta = document.querySelector('.cta');
    const ctaTarget = document.querySelector('#gallery');
    if(cta && ctaTarget) {
        cta.addEventListener('click', () => {
            cta.classList.add('pulse');
            setTimeout(() => cta.classList.remove('pulse'), 650);
            ctaTarget.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Header shrink effect
    const header = document.querySelector('.site-header');
    if(header) {
        const scroller = () => {
            header.classList.toggle('shrink', window.scrollY > 40);
        };
        window.addEventListener('scroll', scroller, { passive: true });
        scroller();
    }

    // Lazy loading images
    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => {
        const markLoaded = () => {
            img.classList.add('loaded');
            img.classList.remove('blur');
        };

        if(img.complete && img.naturalWidth > 0) {
            markLoaded();
        } else {
            img.addEventListener('load', markLoaded, { once: true });
            img.addEventListener('error', () => {
                img.classList.remove('blur');
            }, { once: true });
        }
    });

    // Card tilt effect
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const handlePointer = (e) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rotY = (px - 0.5) * 12;
            const rotX = (0.5 - py) * 8;
            
            card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
            card.classList.add('tilt');
        };

        card.addEventListener('pointermove', handlePointer);
        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
            card.classList.remove('tilt');
        });
    });

    // Region Selector
    const regionSelector = document.querySelector('#region-selector');
    if (regionSelector) {
        // Check if region is already selected
        const selectedRegion = localStorage.getItem('selected-region');
        if (!selectedRegion) {
            regionSelector.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        // Handle region selection
        const regionButtons = regionSelector.querySelectorAll('.region-btn');
        regionButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const region = btn.dataset.region;
                localStorage.setItem('selected-region', region);
                regionSelector.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                
                // Optional: Update content based on region
                updateRegionContent(region);
            });
        });
    }

    // Gallery Management
    const galleryGrid = document.querySelector('#gallery-grid');
    const loadMoreBtn = document.querySelector('.load-more-btn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentPage = 1;
    let currentFilter = 'all';

    // Sample gallery data (replace with your actual data)
    const galleryItems = Array.from({ length: 120 }, (_, i) => ({
        id: i + 1,
        title: `Style ${i + 1}`,
        category: ['casual', 'formal', 'streetwear', 'vintage', 'athletic', 'accessories'][Math.floor(Math.random() * 6)],
        image: `https://source.unsplash.com/600x800?fashion&sig=${i}`,
        description: 'Fashion item description'
    }));

    function createGalleryItem(item) {
        return `
            <div class="gallery-item" data-category="${item.category}">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="gallery-item-overlay">
                    <h3 class="gallery-item-title">${item.title}</h3>
                    <p class="gallery-item-category">${item.category}</p>
                </div>
            </div>
        `;
    }

    function loadGalleryItems(filter = 'all', page = 1) {
        const itemsPerPage = 20;
        const startIndex = (page - 1) * itemsPerPage;
        const filteredItems = filter === 'all' 
            ? galleryItems 
            : galleryItems.filter(item => item.category === filter);
        
        const itemsToShow = filteredItems.slice(startIndex, startIndex + itemsPerPage);
        
        if (page === 1) {
            galleryGrid.innerHTML = '';
        }

        const fragment = document.createDocumentFragment();
        itemsToShow.forEach(item => {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = createGalleryItem(item);
            fragment.appendChild(tempDiv.firstElementChild);
        });
        
        galleryGrid.appendChild(fragment);

        // Update load more button visibility
        loadMoreBtn.style.display = startIndex + itemsPerPage >= filteredItems.length ? 'none' : 'block';
    }

    // Initialize gallery
    if (galleryGrid) {
        loadGalleryItems('all', 1);

        // Filter functionality
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                filterBtns.forEach(b => b.classList.toggle('active', b === btn));
                currentFilter = filter;
                currentPage = 1;
                loadGalleryItems(filter, 1);
            });
        });

        // Load more functionality
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                currentPage++;
                loadGalleryItems(currentFilter, currentPage);
            });
        }

        // Lazy loading with Intersection Observer
        const lazyLoadObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    lazyLoadObserver.unobserve(img);
                }
            });
        });

        // Apply lazy loading to gallery images
        document.querySelectorAll('.gallery-item img').forEach(img => {
            lazyLoadObserver.observe(img);
        });
    }

    function updateRegionContent(region) {
        // Implement region-specific content updates here
        console.log(`Region selected: ${region}`);
        // You can update prices, shipping info, or content based on region
    }
});