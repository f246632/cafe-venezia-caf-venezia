// Gallery & Lightbox JavaScript

// ===================================
// Gallery Lightbox
// ===================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImageIndex = 0;
const images = Array.from(galleryItems).map(item => ({
    src: item.dataset.image,
    alt: item.querySelector('img').alt
}));

// Open lightbox
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
    const image = images[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
}

// Close lightbox
lightboxClose.addEventListener('click', closeLightbox);

// Close on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Previous image
lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightboxImage();
});

// Next image
lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightboxImage();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            updateLightboxImage();
            break;
        case 'ArrowRight':
            currentImageIndex = (currentImageIndex + 1) % images.length;
            updateLightboxImage();
            break;
    }
});

// Touch events for mobile swipe
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next image
            currentImageIndex = (currentImageIndex + 1) % images.length;
            updateLightboxImage();
        } else {
            // Swipe right - previous image
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            updateLightboxImage();
        }
    }
}

// ===================================
// Gallery Image Loading Effect
// ===================================
function initGalleryEffects() {
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');

        // Add loading effect
        img.addEventListener('load', () => {
            item.style.opacity = '1';
        });

        // Stagger animation
        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.3s ease';
            item.style.opacity = '1';
        }, index * 100);
    });
}

// Initialize gallery effects when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGalleryEffects);
} else {
    initGalleryEffects();
}

// ===================================
// Preload adjacent images in lightbox
// ===================================
function preloadAdjacentImages(index) {
    const prevIndex = (index - 1 + images.length) % images.length;
    const nextIndex = (index + 1) % images.length;

    [prevIndex, nextIndex].forEach(i => {
        const img = new Image();
        img.src = images[i].src;
    });
}

// Preload when lightbox opens
const originalOpenLightbox = openLightbox;
openLightbox = function(index) {
    originalOpenLightbox(index);
    preloadAdjacentImages(index);
};
