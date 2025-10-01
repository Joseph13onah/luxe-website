// Blog Page Functionality
document.addEventListener('DOMContentLoaded', () => {
    initBlogFeatures();
});

function initBlogFeatures() {
    // Category Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const posts = document.querySelectorAll('.post-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter posts
            const category = button.dataset.category;
            
            posts.forEach(post => {
                if (category === 'all' || post.dataset.category === category) {
                    post.style.display = 'block';
                    setTimeout(() => post.style.opacity = '1', 10);
                } else {
                    post.style.opacity = '0';
                    setTimeout(() => post.style.display = 'none', 300);
                }
            });
        });
    });

    // Load More Functionality
    const loadMoreBtn = document.querySelector('.load-more button');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMorePosts);
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Initialize Parallax Effect
    initParallax();
}

function loadMorePosts() {
    // Simulate loading more posts
    const loadMoreBtn = document.querySelector('.load-more button');
    loadMoreBtn.innerHTML = 'Loading...';
    
    // Simulate API call delay
    setTimeout(() => {
        const postsGrid = document.querySelector('.posts-grid');
        
        // Add new posts (this would normally come from an API)
        const newPosts = createNewPosts();
        postsGrid.insertAdjacentHTML('beforeend', newPosts);
        
        // Initialize AOS for new elements
        AOS.refresh();
        
        loadMoreBtn.innerHTML = 'Load More Stories';
    }, 1000);
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const submitBtn = form.querySelector('button');
    
    // Disable form while processing
    form.querySelector('input').disabled = true;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Subscribing...';
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'newsletter-success';
        successMessage.innerHTML = 'Thank you for subscribing!';
        
        form.innerHTML = '';
        form.appendChild(successMessage);
    }, 1000);
}

function initParallax() {
    const featuredImage = document.querySelector('.featured-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (featuredImage) {
            featuredImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

function createNewPosts() {
    // This would normally fetch from an API
    return `
        <article class="post-card" data-aos="fade-up" data-category="trends">
            <div class="post-image">
                <img src="https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg" alt="Street Style">
                <div class="post-category">Trends</div>
            </div>
            <div class="post-content">
                <h3>Street Style: The New Luxury</h3>
                <p>How streetwear is redefining luxury fashion in 2025.</p>
                <div class="post-meta">
                    <span class="date">Sept 15, 2025</span>
                    <span class="read-time">7 min read</span>
                </div>
            </div>
        </article>
        <article class="post-card" data-aos="fade-up" data-category="style-tips">
            <div class="post-image">
                <img src="https://images.pexels.com/photos/2896840/pexels-photo-2896840.jpeg" alt="Accessorizing">
                <div class="post-category">Style Tips</div>
            </div>
            <div class="post-content">
                <h3>The Art of Accessorizing</h3>
                <p>Master the final touches that make an outfit extraordinary.</p>
                <div class="post-meta">
                    <span class="date">Sept 12, 2025</span>
                    <span class="read-time">5 min read</span>
                </div>
            </div>
        </article>
    `;
}