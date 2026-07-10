/**
 * pages/course-python.js
 * Renders the sidebar and the lesson overview cards on course-python.html
 */

document.addEventListener('DOMContentLoaded', () => {
  mountSidebar('[data-sidebar]', PYTHON_LESSONS, null);

  const listEl = document.querySelector('[data-lesson-overview-list]');
  if (listEl) {
    listEl.innerHTML = PYTHON_LESSONS.map((lesson) => {
      const complete = isLessonComplete(lesson.id);
      return `
        <a class="card reveal reveal-child" href="lesson.html?id=${lesson.id}" style="display:flex; align-items:center; justify-content:space-between; color:inherit; margin-bottom: 12px;">
          <div style="display:flex; align-items:center; gap:16px;">
            <span class="lesson-num" style="font-family: var(--font-mono); color: var(--color-text-faint);">${String(lesson.order).padStart(2, '0')}</span>
            <span style="font-weight:600;">${lesson.title}</span>
          </div>
          ${complete ? '<span class="badge badge-easy">Completed</span>' : '<span class="badge badge-neutral">Not started</span>'}
        </a>`;
    }).join('');
  }

  const summary = getProgressSummary(PYTHON_LESSONS.length);
  const barEl = document.querySelector('[data-course-progress-bar]');
  const labelEl = document.querySelector('[data-course-progress-label]');
  if (barEl) barEl.style.width = summary.percentComplete + '%';
  if (labelEl) labelEl.textContent = `${summary.completedCount} of ${summary.totalCount} lessons complete`;

  initScrollReveal();
});
