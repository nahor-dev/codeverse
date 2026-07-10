/**
 * progress.js
 * Single source of truth for reading/writing learner progress.
 * Every other file must go through these functions — never touch
 * localStorage for progress data directly elsewhere. This keeps the
 * migration to a real backend (PostgreSQL user_progress table) a
 * one-file change later.
 *
 * Schema stored under PROGRESS_KEY:
 * {
 *   completedLessons: {
 *     "python-variables": { completedAt: ISOString, quizScore: {correct, total} }
 *   },
 *   lastVisited: "python-loops",
 *   updatedAt: ISOString
 * }
 */

const PROGRESS_KEY = 'codeverse_progress';

function _readRaw() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { completedLessons: {}, lastVisited: null, updatedAt: null };
    return JSON.parse(raw);
  } catch (e) {
    console.error('CodeVerse: failed to read progress, resetting.', e);
    return { completedLessons: {}, lastVisited: null, updatedAt: null };
  }
}

function _writeRaw(data) {
  data.updatedAt = new Date().toISOString();
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}

function markLessonComplete(lessonId, quizScore) {
  const data = _readRaw();
  data.completedLessons[lessonId] = {
    completedAt: new Date().toISOString(),
    quizScore: quizScore || null,
  };
  _writeRaw(data);
}

function isLessonComplete(lessonId) {
  const data = _readRaw();
  return Boolean(data.completedLessons[lessonId]);
}

function setLastVisited(lessonId) {
  const data = _readRaw();
  data.lastVisited = lessonId;
  _writeRaw(data);
}

function getLastVisited() {
  return _readRaw().lastVisited;
}

function getCompletedLessonIds() {
  return Object.keys(_readRaw().completedLessons);
}

function getProgressSummary(totalLessonCount) {
  const data = _readRaw();
  const completedIds = Object.keys(data.completedLessons);
  const scored = completedIds
    .map((id) => data.completedLessons[id].quizScore)
    .filter(Boolean);

  const avgScorePct = scored.length
    ? Math.round(
        (scored.reduce((sum, s) => sum + s.correct / s.total, 0) / scored.length) * 100
      )
    : null;

  return {
    completedCount: completedIds.length,
    totalCount: totalLessonCount,
    percentComplete: totalLessonCount
      ? Math.round((completedIds.length / totalLessonCount) * 100)
      : 0,
    avgQuizScorePct: avgScorePct,
    lastVisited: data.lastVisited,
  };
}

function resetProgress() {
  localStorage.removeItem(PROGRESS_KEY);
}
