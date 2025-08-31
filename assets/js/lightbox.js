/**
 * Lightbox functionality for Lumen portfolio
 */

class Lightbox {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.querySelector('.lightbox-image');
        this.lightboxTitle = document.querySelector('.lightbox-title');
        this.lightboxDesc = document.querySelector('.lightbox-desc');
        this.lightboxClose = document.querySelector('.lightbox-close');
        this.lightboxPrev = document.querySelector('.lightbox-prev');
        this.lightboxNext = document.querySelector('.lightbox-next');
        
        this.images = [];
        this.currentIndex = 0;
        
        this.init();
    }
    
    init() {
        // Add event listeners
        this.lightboxClose.addEventListener('click', () => this.close());
        this.lightboxPrev.addEventListener('click', () => this.prev());
        this.lightboxNext.addEventListener('click', () => this.next());
        
        // Close lightbox when clicking on backdrop
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.close();
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
        
        // Prevent scrolling when lightbox is open
        this.lightbox.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
    }
    
    open(index, images) {
        if (images) {
            this.images = images;
        }
        
        this.currentIndex = index;
        this.updateContent();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Trap focus inside lightbox
        this.lightbox.setAttribute('aria-hidden', 'false');
        this.lightboxClose.focus();
    }
    
    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Re-enable scrolling
        
        // Release focus trap
        this.lightbox.setAttribute('aria-hidden', 'true');
    }
    
    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateContent();
    }
    
    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateContent();
    }
    
    updateContent() {
        const image = this.images[this.currentIndex];
        
        // Preload next image for smoother transitions
        const nextIndex = (this.currentIndex + 1) % this.images.length;
        const nextImage = new Image();
        nextImage.src = this.images[nextIndex].src;
        
        // Apply fade transition
        this.lightboxImage.style.opacity = '0';
        
        setTimeout(() => {
            this.lightboxImage.src = image.src;
            this.lightboxImage.alt = image.alt;
            this.lightboxTitle.textContent = image.title;
            this.lightboxDesc.textContent = image.description;
            
            this.lightboxImage.style.opacity = '1';
        }, 300);
    }
    
    handleKeydown(e) {
        if (!this.lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                this.close();
                break;
            case 'ArrowLeft':
                this.prev();
                break;
            case 'ArrowRight':
                this.next();
                break;
        }
    }
}

// Initialize lightbox when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.lightbox = new Lightbox();
});