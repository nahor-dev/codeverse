/**
 * pages/home.js
 * Populates the home page's dynamic sections.
 */

document.addEventListener('DOMContentLoaded', () => {
  const featuresEl = document.querySelector('[data-features]');
  if (featuresEl) {
    const features = [
      { iconLabel: '◆', title: 'Built for beginners', description: 'Every lesson assumes zero prior experience and builds one idea at a time.' },
      { iconLabel: '✍', title: 'Written lessons', description: 'Learn through clear written explanations with examples and quizzes for every concept.' },
      { iconLabel: '✓', title: 'Instant quiz feedback', description: 'Check your understanding right after each lesson, with explanations for every answer.' },
      { iconLabel: '↻', title: 'Track your progress', description: 'See exactly which lessons you have completed and pick up where you left off.' },
      { iconLabel: '⌘', title: 'Find anything fast', description: 'Jump straight to any lesson with instant search.' },
      { iconLabel: '⚡', title: 'Practice problems at every level', description: 'Build confidence with easy, medium, and hard problems designed to reinforce what you just learned.' },
    ];
    featuresEl.innerHTML = features.map(renderFeatureCard).join('');
  }

  const coursesEl = document.querySelector('[data-course-preview]');
  if (coursesEl) {
    coursesEl.innerHTML = COURSES.map(renderCourseCard).join('');
  }

  const testimonialsEl = document.querySelector('[data-testimonials]');
  if (testimonialsEl) {
    const testimonials = [
      { quote: 'I had never written a line of code before, but the lessons made Python feel simple and practical. The practice problems helped me build confidence fast.', name: 'Maya R.', role: 'Complete beginner' },
      { quote: 'The explanations are clear, and the quizzes are perfect for checking that I really understood each concept. I finally feel ready to build my own small projects.', name: 'Noah K.', role: 'Self-taught learner' },
      { quote: 'I love how each lesson ends with real problems at three difficulty levels. Easy, medium, and hard challenges make it easy to learn at my own pace.', name: 'Aisha S.', role: 'New Python student' },
    ];
    testimonialsEl.innerHTML = testimonials.map(renderTestimonialCard).join('');
  }

  initScrollReveal();
});
