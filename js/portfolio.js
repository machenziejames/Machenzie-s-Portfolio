/* ============================================================
   portfolio.js — JavaScript for portfolio.html (Portfolio Page)
   Machenzie James S. Selim | Portfolio
   ============================================================ */

/**
 * Opens a project URL in a new browser tab.
 * Called by the "View →" button on each card.
 * @param {string} url - The URL to open
 */
function openProject(url) {
  if (url && url !== '#') {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    alert('Project link coming soon!');
  }
}

// Add hover animation class on card enter
document.querySelectorAll('.portfolio-card').forEach(function(card) {
  card.addEventListener('mouseenter', function() {
    this.classList.add('hovered');
  });
  card.addEventListener('mouseleave', function() {
    this.classList.remove('hovered');
  });
});
