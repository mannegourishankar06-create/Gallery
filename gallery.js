class ImageGallery {
  constructor() {
    this.currentImageIndex = 0;
    this.visibleImages = [];
    this.currentFilter = 'all';
    
    this.initElements();
    this.attachEventListeners();
    this.updateVisibleImages();
  }

  initElements() {
    // Gallery elements
    this.gallery = document.querySelector('.gallery');
    this.galleryItems = document.querySelectorAll('.gallery-item');
    
    // Lightbox elements
    this.lightbox = document.getElementById('lightbox');
    this.lightboxImage = document.getElementById('lightboxImage');
    this.lightboxTitle = document.getElementById('lightboxTitle');
    this.lightboxCounter = document.getElementById('lightboxCounter');
    this.lightboxClose = document.getElementById('lightboxClose');
    this.lightboxPrev = document.getElementById('lightboxPrev');
    this.lightboxNext = document.getElementById('lightboxNext');
    
    // Filter elements
    this.filterBtns = document.querySelectorAll('.filter-btn');
  }

  attachEventListeners() {
    // Gallery items click
    this.galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => this.openLightbox(item));
    });

    // Lightbox controls
    this.lightboxClose.addEventListener('click', () => this.closeLightbox());
    this.lightboxPrev.addEventListener('click', () => this.previousImage());
    this.lightboxNext.addEventListener('click', () => this.nextImage());
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    
    // Lightbox background click
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });

    // Filter buttons
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => this.filterGallery(btn));
    });
  }

  openLightbox(galleryItem) {
    // Find the image index among visible items
    const clickedImage = galleryItem.querySelector('.gallery-image');
    const title = galleryItem.querySelector('.gallery-title').textContent;
    
    this.currentImageIndex = this.visibleImages.indexOf(galleryItem);
    
    this.updateLightbox();
    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  updateLightbox() {
    if (this.visibleImages.length === 0) return;

    const item = this.visibleImages[this.currentImageIndex];
    const image = item.querySelector('.gallery-image');
    const title = item.querySelector('.gallery-title').textContent;
    
    this.lightboxImage.src = image.src;
    this.lightboxImage.alt = image.alt;
    this.lightboxTitle.textContent = title;
    this.lightboxCounter.textContent = `${this.currentImageIndex + 1} / ${this.visibleImages.length}`;
  }

  nextImage() {
    if (this.visibleImages.length === 0) return;
    this.currentImageIndex = (this.currentImageIndex + 1) % this.visibleImages.length;
    this.updateLightbox();
  }

  previousImage() {
    if (this.visibleImages.length === 0) return;
    this.currentImageIndex = (this.currentImageIndex - 1 + this.visibleImages.length) % this.visibleImages.length;
    this.updateLightbox();
  }

  handleKeyboard(event) {
    if (!this.lightbox.classList.contains('active')) return;

    switch(event.key) {
      case 'ArrowRight':
        event.preventDefault();
        this.nextImage();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.previousImage();
        break;
      case 'Escape':
        this.closeLightbox();
        break;
    }
  }

  filterGallery(button) {
    const filter = button.dataset.filter;
    
    // Update active button
    this.filterBtns.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    this.currentFilter = filter;
    this.updateVisibleImages();
  }

  updateVisibleImages() {
    this.visibleImages = [];
    
    this.galleryItems.forEach((item) => {
      const category = item.dataset.category;
      const isMatch = this.currentFilter === 'all' || category === this.currentFilter;
      
      if (isMatch) {
        item.classList.remove('hidden');
        item.classList.add('visible');
        this.visibleImages.push(item);
      } else {
        item.classList.add('hidden');
        item.classList.remove('visible');
      }
    });

    // Reset lightbox if current index is out of bounds
    if (this.currentImageIndex >= this.visibleImages.length) {
      this.currentImageIndex = 0;
    }
  }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ImageGallery();
});