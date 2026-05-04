/* ============================================================
   home.js — JavaScript for index.html (Home Page)
   Machenzie James S. Selim | Portfolio
   ============================================================ */

/* ── CAROUSEL ── */
let currentSlide = 0;
const track = document.getElementById('carouselTrack');
const slides = track.querySelectorAll('.carousel-slide');
const dotsContainer = document.getElementById('carouselDots');

// Build dot indicators dynamically
slides.forEach(function(_, i) {
  const dot = document.createElement('button');
  dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
  dot.addEventListener('click', function() {
    goTo(i);
  });
  dotsContainer.appendChild(dot);
});

/**
 * Move carousel to a specific slide index.
 * @param {number} n - Target slide index
 */
function goTo(n) {
  currentSlide = (n + slides.length) % slides.length;
  track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

  // Update active dot
  dotsContainer.querySelectorAll('.carousel-dot').forEach(function(dot, i) {
    dot.classList.toggle('active', i === currentSlide);
  });
}

/**
 * Move carousel forward or backward by one slide.
 * @param {number} dir - Direction: 1 (next) or -1 (previous)
 */
function moveCarousel(dir) {
  goTo(currentSlide + dir);
}

// Auto-advance every 5 seconds
setInterval(function() {
  moveCarousel(1);
}, 5000);
