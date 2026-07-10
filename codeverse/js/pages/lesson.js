/**
 * pages/lesson.js
 * Reads ?id=<lessonId> from the URL, looks it up in PYTHON_LESSONS,
 * and renders the full lesson layout via renderLessonPage().
 */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const lessonId = params.get('id') || PYTHON_LESSONS[0].id;
  const lesson = getLessonById(lessonId);

  mountSidebar('[data-sidebar]', PYTHON_LESSONS, lessonId);

  if (!lesson) {
    document.querySelector('#lesson-content').innerHTML = `
      <p>We could not find that lesson.</p>
      <a class="btn btn-primary" href="course-python.html">Back to course</a>
    `;
    return;
  }

  renderLessonPage(lesson);
});
