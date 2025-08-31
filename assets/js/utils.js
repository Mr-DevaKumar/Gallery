/**
 * Utility functions for Lumen portfolio
 */

// Debounce function to limit how often a function can fire
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Check if element is in viewport
function isInViewport(element, offset = 0) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * offset &&
        rect.bottom >= 0
    );
}

// Preload images for better performance
function preloadImages(imageArray) {
    imageArray.forEach(imageSrc => {
        const img = new Image();
        img.src = imageSrc;
    });
}

// Get scroll position
function getScrollPosition() {
    return window.pageYOffset || document.documentElement.scrollTop;
}

// Set scroll position
function setScrollPosition(position) {
    window.scrollTo(0, position);
}

// Check if user prefers reduced motion
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Format image filename with dimensions
function getResponsiveImageSrc(baseName, extension = 'jpg') {
    const width = window.innerWidth;
    let sizeSuffix;
    
    if (width >= 1200) {
        sizeSuffix = 'large';
    } else if (width >= 768) {
        sizeSuffix = 'medium';
    } else {
        sizeSuffix = 'small';
    }
    
    return `assets/images/${baseName}-${sizeSuffix}.${extension}`;
}

// Export utility functions
window.utils = {
    debounce,
    isInViewport,
    preloadImages,
    getScrollPosition,
    setScrollPosition,
    prefersReducedMotion,
    getResponsiveImageSrc
};