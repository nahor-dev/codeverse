/**
 * renderSidebar.js
 * Builds the lesson navigation sidebar shown on the course page and
 * every lesson page. Reflects completion state from progress.js.
 */

function renderSidebar(lessons, activeLessonId) {
  const items = lessons
    .map((lesson) => {
      const isActive = lesson.id === activeLessonId;
      const isComplete = isLessonComplete(lesson.id);
      return `
        <li class="lesson-nav-item${isComplete ? ' is-complete' : ''}">
          <a href="lesson.html?id=${lesson.id}" class="${isActive ? 'is-active' : ''}" ${isActive ? 'aria-current="page"' : ''}>
            <span class="lesson-num">${String(lesson.order).padStart(2, '0')}</span>
            <span>${escapeHtml(lesson.title)}</span>
          </a>
        </li>`;
    })
    .join('');

  return `
    <h3>Python Course</h3>
    <ul class="lesson-nav-list">${items}</ul>
  `;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function mountSidebar(containerSelector, lessons, activeLessonId) {
  const el = document.querySelector(containerSelector);
  if (!el) return;
  el.innerHTML = renderSidebar(lessons, activeLessonId);
}
