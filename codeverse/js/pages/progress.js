/**
 * pages/progress.js
 * Renders the Progress page: summary stats, Continue Learning card,
 * and a full per-lesson completion list. Includes a reset control.
 */

document.addEventListener('DOMContentLoaded', () => {
  renderProgressPage();

  const resetBtn = document.querySelector('[data-reset-progress]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset all progress? This cannot be undone.')) {
        resetProgress();
        renderProgressPage();
      }
    });
  }
});

function renderProgressPage() {
  const summary = getProgressSummary(PYTHON_LESSONS.length);

  const statsEl = document.querySelector('[data-progress-stats]');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="card stat-card reveal reveal-child">
        <div class="stat-value">${summary.percentComplete}%</div>
        <div class="stat-label">Overall progress</div>
      </div>
      <div class="card stat-card reveal reveal-child">
        <div class="stat-value">${summary.completedCount}/${summary.totalCount}</div>
        <div class="stat-label">Lessons completed</div>
      </div>
      <div class="card stat-card reveal reveal-child">
        <div class="stat-value">${summary.avgQuizScorePct !== null ? summary.avgQuizScorePct + '%' : '—'}</div>
        <div class="stat-label">Average quiz score</div>
      </div>
    `;
  }

  const continueEl = document.querySelector('[data-continue-card]');
  if (continueEl) {
    const lastId = summary.lastVisited;
    const lastLesson = lastId ? getLessonById(lastId) : null;
    if (lastLesson) {
      continueEl.innerHTML = `
        <div>
          <div class="badge badge-accent" style="margin-bottom:8px;">Continue learning</div>
          <h3 style="margin-bottom:4px;">${lastLesson.title}</h3>
          <p style="margin:0;">Pick up right where you left off.</p>
        </div>
        <a class="btn btn-primary" href="lesson.html?id=${lastLesson.id}">Resume lesson</a>
      `;
    } else {
      continueEl.innerHTML = `
        <div>
          <div class="badge badge-accent" style="margin-bottom:8px;">Get started</div>
          <h3 style="margin-bottom:4px;">Begin the Python course</h3>
          <p style="margin:0;">You have not visited any lessons yet.</p>
        </div>
        <a class="btn btn-primary" href="lesson.html?id=${PYTHON_LESSONS[0].id}">Start learning</a>
      `;
    }
  }

  const listEl = document.querySelector('[data-lesson-progress-list]');
  if (listEl) {
    if (PYTHON_LESSONS.length === 0) {
      listEl.innerHTML = '<div class="empty-state">No lessons available yet.</div>';
    } else {
      listEl.innerHTML = PYTHON_LESSONS.map((lesson) => {
        const complete = isLessonComplete(lesson.id);
        return `
          <li class="lesson-progress-row">
            <span class="lp-name">
              <span class="lesson-num" style="font-family: var(--font-mono); color: var(--color-text-faint);">${String(lesson.order).padStart(2, '0')}</span>
              ${lesson.title}
            </span>
            ${complete ? '<span class="badge badge-easy">Completed</span>' : '<span class="badge badge-neutral">Not started</span>'}
          </li>`;
      }).join('');
    }
  }

  initScrollReveal();
}
