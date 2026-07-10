/**
 * search.js
 * Client-side instant search over lesson data (no server, no build index —
 * fine at this content scale; revisit if lesson count grows by 10x).
 * Opens with the search trigger button or Cmd/Ctrl+K, closes on Escape.
 */

function initSearch() {
  const overlay = document.querySelector('[data-search-overlay]');
  const trigger = document.querySelector('[data-search-trigger]');
  const input = document.querySelector('[data-search-input]');
  const resultsEl = document.querySelector('[data-search-results]');
  if (!overlay || !trigger || !input || !resultsEl) return;

  const allLessons = typeof PYTHON_LESSONS !== 'undefined' ? PYTHON_LESSONS : [];

  function open() {
    overlay.classList.add('is-open');
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 10);
  }
  function close() {
    overlay.classList.remove('is-open');
  }

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? allLessons.filter((l) => l.title.toLowerCase().includes(q))
      : allLessons;

    if (matches.length === 0) {
      resultsEl.innerHTML = `<div class="search-empty">No lessons match "${query}".</div>`;
      return;
    }

    resultsEl.innerHTML = matches
      .map(
        (l) => `
        <a class="search-result-item" href="lesson.html?id=${l.id}">
          <span>${l.title}</span>
          <span class="result-course">Python · Lesson ${l.order}</span>
        </a>`
      )
      .join('');
  }

  trigger.addEventListener('click', open);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  input.addEventListener('input', (e) => renderResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      overlay.classList.contains('is-open') ? close() : open();
    }
    if (e.key === 'Escape') close();
  });
}

document.addEventListener('DOMContentLoaded', initSearch);
