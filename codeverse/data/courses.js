/**
 * courses.js
 * Course catalog metadata. Each course points to a lessons array
 * loaded from /data/lessons/<course-id>.js
 */

const COURSES = [
  {
    id: 'python',
    title: 'Python',
    tagline: 'Start from zero and write real programs.',
    description:
      'A complete beginner path through Python — syntax, data structures, functions, and object-oriented programming — built for people who have never written a line of code.',
    icon: 'Py',
    lessonCountLabel: '18 lessons',
    levelLabel: 'Beginner friendly',
    lessonsRef: 'PYTHON_LESSONS', // global set by data/lessons/python.js
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    tagline: 'Coming soon.',
    description: 'Bring your pages to life. Course content is in development.',
    icon: 'Js',
    lessonCountLabel: 'Coming soon',
    levelLabel: 'Beginner friendly',
    lessonsRef: null,
    comingSoon: true,
  },
  {
    id: 'sql',
    title: 'SQL',
    tagline: 'Coming soon.',
    description: 'Query and shape data with confidence. Course content is in development.',
    icon: 'Db',
    lessonCountLabel: 'Coming soon',
    levelLabel: 'Beginner friendly',
    lessonsRef: null,
    comingSoon: true,
  },
];

function getCourseById(id) {
  return COURSES.find((c) => c.id === id) || null;
}
