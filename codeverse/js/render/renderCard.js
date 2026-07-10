/**
 * renderCard.js
 * Small reusable markup builders for card-style UI used across pages.
 */

function renderCourseCard(course) {
  const linkHref = course.comingSoon ? '#' : `course-python.html`;
  const cardInner = `
    <div class="course-card-top">
      <div class="course-icon">${course.icon}</div>
      ${course.comingSoon ? '<span class="badge badge-neutral">Coming soon</span>' : '<span class="badge badge-accent">Available</span>'}
    </div>
    <h3 style="margin-bottom:4px;">${course.title}</h3>
    <p style="margin-bottom:0;">${course.description}</p>
    <div class="course-card-footer">
      <span>${course.lessonCountLabel}</span>
      <span>${course.levelLabel}</span>
    </div>
  `;

  return course.comingSoon
    ? `<div class="card course-card" aria-disabled="true" style="opacity:0.6;">${cardInner}</div>`
    : `<a class="card course-card reveal reveal-child" href="${linkHref}" style="display:block; color:inherit;">${cardInner}</a>`;
}

function renderFeatureCard({ title, description, iconLabel }) {
  return `
    <div class="card feature-card reveal reveal-child">
      <div class="feature-icon">${iconLabel}</div>
      <h3>${title}</h3>
      <p>${description}</p>
    </div>
  `;
}

function renderTestimonialCard({ quote, name, role }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
  return `
    <div class="card testimonial-card reveal reveal-child">
      <p>"${quote}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${initials}</div>
        <div>
          <div style="font-weight:600; font-size: var(--text-sm);">${name}</div>
          <div style="font-size: var(--text-xs); color: var(--color-text-faint);">${role}</div>
        </div>
      </div>
    </div>
  `;
}
