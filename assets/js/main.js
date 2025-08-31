/**
 * Main JavaScript for Lumen portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize components
    initHeader();
    initGallery();
    initScrollAnimations();
    initLoading();

    // Force dark mode
    document.body.classList.remove('light-mode');

    // Add any additional initialization here
});

// Header functionality
function initHeader() {
    const header = document.getElementById('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    let lastScrollY = window.scrollY;

    // Toggle mobile menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Hide header on scroll down, show on scroll up
    window.addEventListener('scroll', utils.debounce(() => {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }

        lastScrollY = window.scrollY;
    }, 100));

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

// Gallery functionality
function initGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');

    // Sample gallery data (in a real project, this might come from an API)
    const galleryData = [
        {
            src: 'assets/images/placeholder-1.jpg',
            alt: 'Minimalist architecture with strong shadows',
            title: 'Urban Geometry',
            description: 'Architectural study of a modern building facade'
        },
        {
            src: 'assets/images/placeholder-2.jpg',
            alt: 'Portrait with dramatic lighting',
            title: 'Silhouette',
            description: 'Portrait photography using natural backlighting'
        },
        {
            src: 'assets/images/placeholder-3.jpg',
            alt: 'Long exposure of city lights at night',
            title: 'Night Traffic',
            description: 'Long exposure photography of urban traffic'
        },
        {
            src: 'assets/images/placeholder-4.jpg',
            alt: 'Macro photography of water droplets',
            title: 'Morning Dew',
            description: 'Macro shot of dew on leaves in early morning'
        },
        {
            src: 'assets/images/placeholder-5.jpg',
            alt: 'Black and white landscape with mountains',
            title: 'Mountain Majesty',
            description: 'Black and white landscape photography'
        },
        {
            src: 'assets/images/placeholder-6.jpg',
            alt: 'Abstract light painting',
            title: 'Light Trails',
            description: 'Long exposure light painting art'
        },
        {
            src: 'assets/images/placeholder-7.jpg',
            alt: 'Minimalist seascape with horizon',
            title: 'Ocean Horizon',
            description: 'Minimalist seascape photography'
        },
        {
            src: 'assets/images/placeholder-8.jpg',
            alt: 'Street photography in rain',
            title: 'Urban Reflection',
            description: 'Street photography with reflective surfaces'
        },
        {
            src: 'assets/images/placeholder-9.jpg',
            alt: 'Portrait with cinematic lighting',
            title: 'Cinematic Portrait',
            description: 'Studio portrait with dramatic lighting'
        },
        {
            src: 'assets/images/placeholder-10.jpg',
            alt: 'Abstract patterns in nature',
            title: 'Natural Patterns',
            description: 'Abstract photography of natural formations'
        },
        {
            src: 'assets/images/placeholder-11.jpg',
            alt: 'Industrial photography with strong lines',
            title: 'Industrial Strength',
            description: 'Industrial architecture photography'
        },
        {
            src: 'assets/images/placeholder-12.jpg',
            alt: 'Astrophotography of milky way',
            title: 'Starry Night',
            description: 'Astrophotography of the night sky'
        }
    ];

    // Preload images for better performance
    const imageSources = galleryData.map(item => item.src);
    utils.preloadImages(imageSources);

    // Generate gallery items
    galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.src}" alt="${item.alt}" class="gallery-image">
            <div class="gallery-caption">
                <h3 class="gallery-title">${item.title}</h3>
                <p class="gallery-desc">${item.description}</p>
            </div>
        `;

        // Add click event to open lightbox
        galleryItem.addEventListener('click', () => {
            if (window.lightbox) {
                window.lightbox.open(index, galleryData);
            }
        });

        galleryGrid.appendChild(galleryItem);
    });
}

// Scroll animations for reveal-on-scroll elements
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section-title, .about-text, .contact-content, .gallery-item');

    function checkElements() {
        animatedElements.forEach(element => {
            if (utils.isInViewport(element, 0.8)) {
                element.classList.add('in-view');
            }
        });
    }

    // Check on load and scroll
    checkElements();
    window.addEventListener('scroll', utils.debounce(checkElements, 50));
}

// Loading functionality
function initLoading() {
    const loadingIndicator = document.getElementById('loading');

    // Hide loading indicator when all assets are loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingIndicator.classList.add('hidden');
        }, 500);
    });

    // Show loading indicator if page takes too long to load
    setTimeout(() => {
        if (document.readyState !== 'complete') {
            loadingIndicator.classList.remove('hidden');
        }
    }, 3000);
}

// Handle responsive images
function handleResponsiveImages() {
    const images = document.querySelectorAll('img[data-srcset]');

    images.forEach(img => {
        const src = utils.getResponsiveImageSrc(img.dataset.base, img.dataset.ext || 'jpg');
        img.src = src;
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random properties for each particle
        const size = Math.random() * 20 + 5;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = 15 + Math.random() * 20;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}vw`;
        particle.style.top = `${posY}vh`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        // Random color from purple spectrum
        const colors = [
            'rgba(147, 112, 219, 0.6)',
            'rgba(138, 43, 226, 0.6)',
            'rgba(148, 0, 211, 0.6)',
            'rgba(186, 85, 211, 0.6)'
        ];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        particlesContainer.appendChild(particle);
    }
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToAnimate = [
        document.getElementById('section-title'),
        document.getElementById('about-text'),
        document.getElementById('card1'),
        document.getElementById('card2'),
        document.getElementById('card3')
    ];

    elementsToAnimate.forEach(element => {
        if (element) {
            observer.observe(element);
        }
    });
    
});

// Initialize responsive images on load and resize
window.addEventListener('load', handleResponsiveImages);
window.addEventListener('resize', utils.debounce(handleResponsiveImages, 250));