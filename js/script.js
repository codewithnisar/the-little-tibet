
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// ========================================
// NAVIGATION
// ========================================

const nav = $('.navbar');
const menu = $('.menu-btn');
const links = $('.nav-links');
const topBtn = $('.top');

function closeMenu() {
    links?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
}

function toggleMenu() {
    if (!links) return;

    const isOpen = links.classList.toggle('open');
    menu?.setAttribute('aria-expanded', String(isOpen));
}

menu?.addEventListener('click', toggleMenu);

// Close menu when clicking outside
document.addEventListener('click', (event) => {
    if (
        links?.classList.contains('open') &&
        !links.contains(event.target) &&
        !menu?.contains(event.target)
    ) {
        closeMenu();
    }
});

// Close menu after navigation
$$('.nav-links a').forEach((link) => {
    link.addEventListener('click', closeMenu);
});

// Active navigation link
const currentPath =
    location.pathname.split('/').pop() || 'index.html';

$$('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');

    if (href === currentPath) {
        link.classList.add('active');
    }
});

// ========================================
// SCROLL EFFECTS
// ========================================

function handleScroll() {
    nav?.classList.toggle('scrolled', window.scrollY > 25);
    topBtn?.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', handleScroll, {
    passive: true
});

handleScroll();

// ========================================
// REVEAL ANIMATIONS
// ========================================

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    $$('.reveal').forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    $$('.reveal').forEach((element) => {
        element.classList.add('visible');
    });
}

// ========================================
// DYNAMIC COPYRIGHT YEAR
// ========================================

$$('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
});

// ========================================
// BACK TO TOP
// ========================================

topBtn?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// GALLERY LIGHTBOX
// ========================================

const galleryImages = $$('.gallery img');
const lightbox = $('.lightbox');

const lightboxImage = lightbox?.querySelector('img');
const closeButton = $('.lightbox .close');
const prevButton = $('.lightbox .prev');
const nextButton = $('.lightbox .next');

let currentImageIndex = 0;

function openLightbox(index) {
    if (!lightbox || !lightboxImage || !galleryImages.length) {
        return;
    }

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt || 'Gallery image';

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

function showPreviousImage() {
    openLightbox(currentImageIndex - 1);
}

function showNextImage() {
    openLightbox(currentImageIndex + 1);
}

// Open image on click
galleryImages.forEach((image, index) => {
    image.addEventListener('click', () => {
        openLightbox(index);
    });
});

// Lightbox buttons
closeButton?.addEventListener('click', closeLightbox);
prevButton?.addEventListener('click', showPreviousImage);
nextButton?.addEventListener('click', showNextImage);

// Close when clicking background
lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (event) => {
    if (!lightbox?.classList.contains('open')) {
        return;
    }

    if (event.key === 'Escape') {
        closeLightbox();
    }

    if (event.key === 'ArrowLeft') {
        showPreviousImage();
    }

    if (event.key === 'ArrowRight') {
        showNextImage();
    }
});

// ========================================
// SMOOTH ANCHOR SCROLLING
// ========================================

$$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');

        if (!href || href === '#') return;

        const target = $(href);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// END OF SCRIPT
// ========================================
