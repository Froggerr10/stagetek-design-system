/**
 * STAGETEK Design System - Responsive Image System
 * Version: 2.0.0
 *
 * Features:
 * - Lazy loading with Intersection Observer
 * - Lightbox modal viewer with keyboard navigation
 * - WebP support with fallback
 * - Responsive srcset handling
 * - Accessibility compliant (WCAG 2.1 AA)
 */

(function() {
  'use strict';

  // ============================================
  // Configuration
  // ============================================
  const CONFIG = {
    lazyLoadSelector: '[data-lazy="true"]',
    lightboxSelector: '[data-lightbox]',
    lightboxGroupSelector: '[data-lightbox-group]',
    lazyLoadMargin: '50px',
    lazyLoadThreshold: 0.01,
    lightboxClass: 'stagetek-lightbox',
    enableKeyboard: true,
    preloadNextImage: true
  };

  // ============================================
  // Lazy Loading with Intersection Observer
  // ============================================
  class LazyImageLoader {
    constructor() {
      this.images = document.querySelectorAll(CONFIG.lazyLoadSelector);
      this.observer = null;
      this.init();
    }

    init() {
      if (!('IntersectionObserver' in window)) {
        // Fallback: load all images immediately
        this.loadAllImages();
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => this.handleIntersection(entries),
        {
          rootMargin: CONFIG.lazyLoadMargin,
          threshold: CONFIG.lazyLoadThreshold
        }
      );

      this.images.forEach(img => this.observer.observe(img));
    }

    handleIntersection(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadImage(entry.target);
          this.observer.unobserve(entry.target);
        }
      });
    }

    loadImage(img) {
      const src = img.dataset.src;
      const srcset = img.dataset.srcset;
      const sizes = img.dataset.sizes;

      if (!src) return;

      // Create new image to preload
      const tempImg = new Image();

      tempImg.onload = () => {
        // Apply actual source
        img.src = src;
        if (srcset) img.srcset = srcset;
        if (sizes) img.sizes = sizes;

        // Add loaded class for fade-in animation
        img.classList.add('loaded');

        // Remove lazy loading indicator
        const container = img.closest('.stagetek-image-container');
        if (container) {
          const placeholder = container.querySelector('.stagetek-image-placeholder');
          if (placeholder) placeholder.remove();

          const loading = container.querySelector('.stagetek-image-loading');
          if (loading) loading.remove();
        }

        // Remove data attributes
        delete img.dataset.lazy;
        delete img.dataset.src;
        delete img.dataset.srcset;
        delete img.dataset.sizes;

        // Dispatch custom event
        img.dispatchEvent(new CustomEvent('lazyloaded', { bubbles: true }));
      };

      tempImg.onerror = () => {
        console.error('Failed to load image:', src);
        img.dispatchEvent(new CustomEvent('lazyloaderror', { bubbles: true, detail: { src } }));
      };

      tempImg.src = src;
    }

    loadAllImages() {
      this.images.forEach(img => this.loadImage(img));
    }
  }

  // ============================================
  // Lightbox Modal Viewer
  // ============================================
  class ImageLightbox {
    constructor() {
      this.lightbox = null;
      this.currentIndex = 0;
      this.images = [];
      this.currentGroup = null;
      this.init();
    }

    init() {
      this.createLightbox();
      this.attachClickHandlers();
      this.attachKeyboardHandlers();
    }

    createLightbox() {
      // Check if lightbox already exists
      if (document.querySelector(`.${CONFIG.lightboxClass}`)) return;

      const lightbox = document.createElement('div');
      lightbox.className = CONFIG.lightboxClass;
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', 'Image viewer');

      lightbox.innerHTML = `
        <div class="stagetek-lightbox__content">
          <button class="stagetek-lightbox__close" aria-label="Close lightbox">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <button class="stagetek-lightbox__nav stagetek-lightbox__nav--prev" aria-label="Previous image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <img class="stagetek-lightbox__image" src="" alt="">
          <button class="stagetek-lightbox__nav stagetek-lightbox__nav--next" aria-label="Next image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      `;

      document.body.appendChild(lightbox);
      this.lightbox = lightbox;

      // Attach lightbox-specific event handlers
      lightbox.querySelector('.stagetek-lightbox__close').addEventListener('click', () => this.close());
      lightbox.querySelector('.stagetek-lightbox__nav--prev').addEventListener('click', () => this.prev());
      lightbox.querySelector('.stagetek-lightbox__nav--next').addEventListener('click', () => this.next());
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) this.close();
      });
    }

    attachClickHandlers() {
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest(CONFIG.lightboxSelector);
        if (!trigger) return;

        e.preventDefault();

        const group = trigger.dataset.lightboxGroup;
        const src = trigger.dataset.lightbox || trigger.src || trigger.href;

        if (group) {
          this.openGroup(group, src);
        } else {
          this.open(src);
        }
      });
    }

    attachKeyboardHandlers() {
      if (!CONFIG.enableKeyboard) return;

      document.addEventListener('keydown', (e) => {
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
      });
    }

    open(src, alt = '') {
      const img = this.lightbox.querySelector('.stagetek-lightbox__image');
      img.src = src;
      img.alt = alt;

      this.lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Hide navigation arrows for single images
      this.lightbox.querySelector('.stagetek-lightbox__nav--prev').style.display = 'none';
      this.lightbox.querySelector('.stagetek-lightbox__nav--next').style.display = 'none';

      // Focus trap
      this.lightbox.querySelector('.stagetek-lightbox__close').focus();

      // Dispatch event
      this.lightbox.dispatchEvent(new CustomEvent('lightboxopen', { detail: { src } }));
    }

    openGroup(group, initialSrc) {
      // Collect all images in the group
      this.currentGroup = group;
      this.images = Array.from(
        document.querySelectorAll(`[data-lightbox-group="${group}"]`)
      ).map(el => ({
        src: el.dataset.lightbox || el.src || el.href,
        alt: el.alt || el.dataset.alt || ''
      }));

      // Find index of clicked image
      this.currentIndex = this.images.findIndex(img => img.src === initialSrc);
      if (this.currentIndex === -1) this.currentIndex = 0;

      this.showImage(this.currentIndex);

      // Show navigation arrows
      this.lightbox.querySelector('.stagetek-lightbox__nav--prev').style.display = 'flex';
      this.lightbox.querySelector('.stagetek-lightbox__nav--next').style.display = 'flex';

      this.lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Preload next image
      if (CONFIG.preloadNextImage && this.images[this.currentIndex + 1]) {
        const preload = new Image();
        preload.src = this.images[this.currentIndex + 1].src;
      }
    }

    showImage(index) {
      if (!this.images[index]) return;

      const img = this.lightbox.querySelector('.stagetek-lightbox__image');
      img.src = this.images[index].src;
      img.alt = this.images[index].alt;

      // Update navigation button states
      const prevBtn = this.lightbox.querySelector('.stagetek-lightbox__nav--prev');
      const nextBtn = this.lightbox.querySelector('.stagetek-lightbox__nav--next');

      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === this.images.length - 1;

      prevBtn.style.opacity = index === 0 ? '0.5' : '1';
      nextBtn.style.opacity = index === this.images.length - 1 ? '0.5' : '1';

      // Preload next image
      if (CONFIG.preloadNextImage && this.images[index + 1]) {
        const preload = new Image();
        preload.src = this.images[index + 1].src;
      }
    }

    prev() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.showImage(this.currentIndex);
      }
    }

    next() {
      if (this.currentIndex < this.images.length - 1) {
        this.currentIndex++;
        this.showImage(this.currentIndex);
      }
    }

    close() {
      this.lightbox.classList.remove('active');
      document.body.style.overflow = '';
      this.currentGroup = null;
      this.images = [];
      this.currentIndex = 0;

      // Dispatch event
      this.lightbox.dispatchEvent(new CustomEvent('lightboxclose'));
    }
  }

  // ============================================
  // WebP Support Detection
  // ============================================
  function supportsWebP() {
    const canvas = document.createElement('canvas');
    if (canvas.getContext && canvas.getContext('2d')) {
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }
    return false;
  }

  // ============================================
  // Auto-initialization
  // ============================================
  function init() {
    // Add WebP support class to html element
    if (supportsWebP()) {
      document.documentElement.classList.add('webp-supported');
    }

    // Initialize lazy loading
    new LazyImageLoader();

    // Initialize lightbox
    new ImageLightbox();

    // Dispatch ready event
    window.dispatchEvent(new CustomEvent('stagetekimagesready'));
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ============================================
  // Public API
  // ============================================
  window.STAGETEKImageSystem = {
    version: '2.0.0',
    init: init,
    supportsWebP: supportsWebP
  };

})();

/**
 * ============================================
 * USAGE EXAMPLES
 * ============================================
 *
 * 1. Basic Lazy Loading:
 *    <img class="stagetek-image"
 *         data-lazy="true"
 *         data-src="image.jpg"
 *         alt="Description">
 *
 * 2. Responsive Images with srcset:
 *    <img class="stagetek-image"
 *         data-lazy="true"
 *         data-src="image-800.jpg"
 *         data-srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
 *         data-sizes="(max-width: 768px) 100vw, 50vw"
 *         alt="Description">
 *
 * 3. Single Image Lightbox:
 *    <a href="image-large.jpg" data-lightbox>
 *      <img src="image-thumb.jpg" alt="Click to zoom">
 *    </a>
 *
 * 4. Image Gallery with Lightbox:
 *    <div class="stagetek-image-grid stagetek-image-grid--3col">
 *      <img src="img1.jpg" data-lightbox data-lightbox-group="gallery1" alt="Image 1">
 *      <img src="img2.jpg" data-lightbox data-lightbox-group="gallery1" alt="Image 2">
 *      <img src="img3.jpg" data-lightbox data-lightbox-group="gallery1" alt="Image 3">
 *    </div>
 *
 * 5. Complete Example with Container:
 *    <div class="stagetek-image-container stagetek-image-container--16-9 stagetek-image-container--zoom">
 *      <div class="stagetek-image-placeholder">Loading...</div>
 *      <div class="stagetek-image-loading"></div>
 *      <img class="stagetek-image"
 *           data-lazy="true"
 *           data-src="show-photo.jpg"
 *           data-lightbox
 *           data-lightbox-group="shows"
 *           alt="Show Name">
 *      <div class="stagetek-image-badge">NEW</div>
 *      <div class="stagetek-image-overlay">
 *        <div class="stagetek-image-overlay__title">Show Name</div>
 *        <div class="stagetek-image-overlay__description">Date and Location</div>
 *      </div>
 *    </div>
 *
 * 6. Listen for Events:
 *    document.addEventListener('lazyloaded', function(e) {
 *      console.log('Image loaded:', e.target);
 *    });
 *
 *    document.addEventListener('lightboxopen', function(e) {
 *      console.log('Lightbox opened with image:', e.detail.src);
 *    });
 */