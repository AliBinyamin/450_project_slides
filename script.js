let currentSlide = 1;
const totalSlides = 8;

// Initialize navigation dots
function initDots() {
  const navDots = document.querySelector('.nav-dots');
  for (let i = 1; i <= totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'nav-dot';
    if (i === 1) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    navDots.appendChild(dot);
  }
}

// Change slide
function changeSlide(direction) {
  const newSlide = currentSlide + direction;
  if (newSlide >= 1 && newSlide <= totalSlides) {
    goToSlide(newSlide);
  }
}

// Go to specific slide
function goToSlide(slideNumber) {
  // Remove active class from current slide
  document.querySelector(`.slide[data-slide="${currentSlide}"]`).classList.remove('active');
  document.querySelectorAll('.nav-dot')[currentSlide - 1].classList.remove('active');
  
  // Update current slide
  currentSlide = slideNumber;
  
  // Add active class to new slide
  document.querySelector(`.slide[data-slide="${currentSlide}"]`).classList.add('active');
  document.querySelectorAll('.nav-dot')[currentSlide - 1].classList.add('active');
  
  // Update counter
  document.getElementById('current').textContent = currentSlide;
  
  // Update button states
  updateButtons();
}

// Update navigation buttons
function updateButtons() {
  const prevBtn = document.querySelector('.nav-btn.prev');
  const nextBtn = document.querySelector('.nav-btn.next');
  
  prevBtn.disabled = currentSlide === 1;
  nextBtn.disabled = currentSlide === totalSlides;
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    changeSlide(1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    changeSlide(-1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    goToSlide(1);
  } else if (e.key === 'End') {
    e.preventDefault();
    goToSlide(totalSlides);
  }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe left - next slide
      changeSlide(1);
    } else {
      // Swipe right - previous slide
      changeSlide(-1);
    }
  }
}

// Auto-animate elements on slide change
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
      const slide = mutation.target;
      if (slide.classList.contains('active')) {
        animateSlideContent(slide);
      }
    }
  });
});

function animateSlideContent(slide) {
  const animatedElements = slide.querySelectorAll('.problem-card, .feature-item, .highlight-item, .team-member');
  animatedElements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
    el.classList.add('animate');
  });
}

// Observe all slides
document.querySelectorAll('.slide').forEach(slide => {
  observer.observe(slide, { attributes: true });
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  initDots();
  updateButtons();
  animateSlideContent(document.querySelector('.slide.active'));
  
  // Add keyboard hint
  const hint = document.createElement('div');
  hint.className = 'keyboard-hint';
  hint.textContent = 'Use ← → arrows or spacebar to navigate';
  document.body.appendChild(hint);
  
  // Hide hint after 5 seconds
  setTimeout(() => {
    hint.style.opacity = '0';
    hint.style.transition = 'opacity 0.5s';
    setTimeout(() => hint.remove(), 500);
  }, 5000);
});

// Add smooth scroll prevention
document.addEventListener('wheel', (e) => {
  if (e.deltaY > 0) {
    changeSlide(1);
  } else {
    changeSlide(-1);
  }
}, { passive: false });

