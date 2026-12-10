// Scroll progress bar
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

// Back to top button
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.innerHTML = '↑';
backToTop.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Toast notification helper
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('visible'), 10);

    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');
const hamburger = document.querySelector('.hamburger');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Set current year in footer
const currentYear = document.getElementById('current-year');
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Active nav link highlighting based on current page
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        item.classList.add('active');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Intersection Observer for reveal animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        const formData = new FormData(this);

        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                showToast('Thank you! Your message has been sent. We will get back to you shortly.', 'success');
                this.reset();
            } else {
                throw new Error('Submission failed');
            }
        })
        .catch(error => {
            showToast('Something went wrong. Please try again or contact us directly.', 'error');
        })
        .finally(() => {
            btn.textContent = originalText;
            btn.disabled = false;
        });
    });
}

// Quote form handling
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Submitting...';
        btn.disabled = true;

        const formData = new FormData(this);

        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                showToast('Thank you! Your quote request has been submitted. We will respond within 24-48 hours.', 'success');
                this.reset();
            } else {
                throw new Error('Submission failed');
            }
        })
        .catch(error => {
            showToast('Something went wrong. Please try again or contact us directly.', 'error');
        })
        .finally(() => {
            btn.textContent = originalText;
            btn.disabled = false;
        });
    });
}

document.querySelectorAll('.image-slider-container').forEach(container => {
    const slider = container.querySelector('.image-slider');
    const previous = container.querySelector('.slider-btn.prev');
    const next = container.querySelector('.slider-btn.next');
    const images = Array.from(slider.querySelectorAll('img'));

    function slide(direction) {
        const currentIndex = Math.round(slider.scrollLeft / slider.clientWidth);
        const nextIndex = (currentIndex + direction + images.length) % images.length;
        slider.scrollTo({ left: nextIndex * slider.clientWidth, behavior: 'smooth' });
    }

    if (previous) previous.addEventListener('click', () => slide(-1));
    if (next) next.addEventListener('click', () => slide(1));

    images.forEach(image => {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-haspopup', 'dialog');
        image.setAttribute('aria-label', `View ${image.alt} in photo viewer`);
    });
});

const galleryLightbox = document.querySelector('.gallery-lightbox');
if (galleryLightbox && typeof galleryLightbox.showModal === 'function') {
    const lightboxImage = galleryLightbox.querySelector('.gallery-lightbox-image');
    const lightboxTitle = galleryLightbox.querySelector('.gallery-lightbox-title');
    const lightboxCounter = galleryLightbox.querySelector('.gallery-lightbox-counter');
    const closeLightbox = galleryLightbox.querySelector('.gallery-lightbox-close');
    const previousPhoto = galleryLightbox.querySelector('.gallery-lightbox-nav.prev');
    const nextPhoto = galleryLightbox.querySelector('.gallery-lightbox-nav.next');
    let activeImages = [];
    let activeIndex = 0;
    let opener = null;

    function showPhoto(index) {
        activeIndex = (index + activeImages.length) % activeImages.length;
        const image = activeImages[activeIndex];
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightboxTitle.textContent = image.closest('.project-card').querySelector('h3').textContent;
        lightboxCounter.textContent = `${activeIndex + 1} / ${activeImages.length}`;
        previousPhoto.hidden = activeImages.length < 2;
        nextPhoto.hidden = activeImages.length < 2;
    }

    document.querySelectorAll('.image-slider img').forEach(image => {
        function openViewer() {
            const slider = image.closest('.image-slider');
            activeImages = Array.from(slider.querySelectorAll('img'));
            activeIndex = activeImages.indexOf(image);
            opener = image;
            showPhoto(activeIndex);
            galleryLightbox.showModal();
        }

        image.addEventListener('click', openViewer);
        image.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openViewer();
            }
        });
    });

    previousPhoto.addEventListener('click', () => showPhoto(activeIndex - 1));
    nextPhoto.addEventListener('click', () => showPhoto(activeIndex + 1));
    closeLightbox.addEventListener('click', () => galleryLightbox.close());

    galleryLightbox.addEventListener('click', event => {
        if (event.target === galleryLightbox) galleryLightbox.close();
    });

    galleryLightbox.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            event.preventDefault();
            galleryLightbox.close();
            return;
        }
        if (event.key === 'ArrowLeft') showPhoto(activeIndex - 1);
        if (event.key === 'ArrowRight') showPhoto(activeIndex + 1);
    });

    galleryLightbox.addEventListener('close', () => {
        if (opener) opener.focus();
    });
}