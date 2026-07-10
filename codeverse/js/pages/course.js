/**
 * pages/course.js
 * Renders the course catalog grid on courses.html
 */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('[data-courses-grid]');
  if (grid) {
    grid.innerHTML = COURSES.map(renderCourseCard).join('');
  }
  initScrollReveal();
});
