# Lumen – Dark Mode Photography Portfolio

A minimalist, dark mode photography portfolio template with immersive full-screen imagery and elegant interactions.

## Features

- **Forced Dark Mode**: Immersive, distraction-free experience
- **Minimal UI**: Fading navigation and controls that disappear during browsing
- **Keyboard Navigation**: Arrow keys for gallery navigation, ESC to exit
- **Reveal-on-Scroll Captions**: Subtle fade-in animations as users explore
- **Responsive Images**: Optimized loading and correct aspect ratios across devices
- **Ambient Background Animation**: Subtle gradient shifts for visual interest
- **Lightbox Functionality**: Fullscreen image viewing with zoom/pan support
- **Performance Optimized**: Lazy loading, image compression, and efficient animations

## Project Structure
lumen-portfolio/
├── index.html
├── assets/
│ ├── css/
│ │ ├── main.css
│ │ └── animations.css
│ ├── js/
│ │ ├── main.js
│ │ ├── lightbox.js
│ │ └── utils.js
│ └── images/
│ ├── placeholder-1.jpg
│ ├── placeholder-2.jpg
│ ├── ...
│ └── placeholder-12.jpg
└── README.md

## How to Run Locally

1. **Clone or download** the project files to your local machine
2. **Add your images** to the `assets/images/` folder
   - For optimal performance, provide images in multiple sizes:
     - `image-name-small.jpg` (max-width: 767px)
     - `image-name-medium.jpg` (max-width: 1199px)
     - `image-name-large.jpg` (min-width: 1200px)
3. **Update the gallery data** in `assets/js/main.js` with your image information
4. **Open `index.html`** in your browser or use a local server for best performance

### Using a Local Server (Recommended)

For the best experience, use a local server:

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js http-server (if installed)
npx http-server

# Using PHP (if installed)
php -S localhost:8000
Then navigate to http://localhost:8000 in your browser.

Customization
Colors and Typography
Modify the CSS custom properties in assets/css/main.css:

css
:root {
    --bg-primary: #0a0a0a;
    --bg-secondary: #141414;
    --text-primary: #ffffff;
    --accent: #7c3aed;
    /* ... more variables */
}
Gallery Content
Update the galleryData array in assets/js/main.js with your images and information:

const galleryData = [
    {
        src: 'assets/images/your-image.jpg',
        alt: 'Description of your image',
        title: 'Your Title',
        description: 'Your description'
    },
    // ... more images
];
Performance Optimization Checklist
Compress all images (aim for < 250KB per image)

Use WebP format for better compression (with JPEG fallbacks)

Implement lazy loading for below-the-fold images

Minify CSS and JavaScript files for production

Enable gzip compression on your server

Set appropriate cache headers for static assets

Consider using a CDN for image delivery

Browser Support
This template supports all modern browsers including:

Chrome (last 2 versions)

Firefox (last 2 versions)

Safari (last 2 versions)

Edge (last 2 versions)

License
This project is open source and available under the MIT License.

Credits
Created with a focus on minimalism, performance, and user experience. Photography placeholder images from Unsplash.

## How to Run the Project

1. Create a folder named `lumen-portfolio`
2. Add the `index.html` file in the root
3. Create the folder structure as shown above
4. Add the CSS files in the `assets/css/` folder
5. Add the JavaScript files in the `assets/js/` folder
6. Add 12 placeholder images named `placeholder-1.jpg` to `placeholder-12.jpg` in the `assets/images/` folder (or replace with your own images)
7. Open `index.html` in a web browser

For optimal performance, it's recommended to run the project through a local server rather than directly opening the HTML file.

This implementation provides a complete, production-ready photography portfolio with all the requested features, including forced dark mode, minimal UI, keyboard navigation, reveal-on-scroll captions, responsive images, ambient animation, and lightbox functionality. The code is well-commented and follows modern best practices for HTML, CSS, and JavaScript.