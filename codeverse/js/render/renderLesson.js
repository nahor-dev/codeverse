/**
 * renderLesson.js
 * Renders one lesson's full content into #lesson-content, following the
 * fixed layout contract: title, breadcrumb, meta, notes, examples,
 * summary, quiz, practice problems, prev/next pager.
 * This is the ONE template every lesson uses — consistency is enforced
 * here in code, not by hand-authoring each lesson page.
 */

function renderLessonPage(lesson) {
  const { prev, next } = getAdjacentLessons(lesson.id);
  const root = document.querySelector('#lesson-content');
  if (!root || !lesson) return;

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a><span class="sep">/</span>
      <a href="course-python.html">Python</a><span class="sep">/</span>
      <span>${lesson.title}</span>
    </nav>

    <header class="lesson-header reveal">
      <h1>${lesson.title}</h1>
      <div class="lesson-meta">
        <span class="meta-item">⏱ ${lesson.readingTime}</span>
        <span class="badge badge-neutral">${lesson.difficulty}</span>
        ${lesson.isDemo ? '<span class="badge badge-accent">Template demo</span>' : ''}
      </div>
    </header>

    ${(!lesson.isDemo && lesson.notes && lesson.notes.includes('This lesson will be added later.')) ? `<p class="lesson-placeholder-note">This lesson's full notes have not been written yet. Content shown below is a placeholder.</p>` : ''}

    <section class="lesson-section reveal">
      <h2>Lesson Notes</h2>
      <div class="lesson-notes">
        ${renderMarkdown(lesson.notes)}
      </div>
    </section>


    <section class="lesson-section reveal">
      <h2>Summary</h2>
      <p>${lesson.summary}</p>
    </section>

    <section class="lesson-section reveal">
      <h2>Theory Quiz</h2>
      <div id="quiz-container"></div>
    </section>

    <section class="lesson-section reveal">
      <h2>Practice Problems</h2>
      ${renderPracticeGroup('Easy', 'badge-easy', lesson.practiceProblems.easy)}
      ${renderPracticeGroup('Medium', 'badge-medium', lesson.practiceProblems.medium)}
      ${renderPracticeGroup('Challenge', 'badge-challenge', lesson.practiceProblems.challenge)}
    </section>

    <div class="mark-complete-row">
      <div>
        <strong>Finished this lesson?</strong>
        <p style="margin:0; font-size: var(--text-sm);">Mark it complete to track your progress.</p>
      </div>
      <button class="btn btn-primary" id="mark-complete-btn">
        ${isLessonComplete(lesson.id) ? 'Completed ✓' : 'Mark as complete'}
      </button>
    </div>

    <nav class="lesson-pager">
      ${
        prev
          ? `<a class="pager-link pager-prev" href="lesson.html?id=${prev.id}"><span class="pager-label">Previous</span><span>${prev.title}</span></a>`
          : '<div></div>'
      }
      ${
        next
          ? `<a class="pager-link pager-next" href="lesson.html?id=${next.id}"><span class="pager-label">Next</span><span>${next.title}</span></a>`
          : '<div></div>'
      }
    </nav>
  `;

  let lastQuizScore = null;
  mountQuiz('#quiz-container', lesson.quiz, (score) => {
    lastQuizScore = score;
  });

  document.getElementById('mark-complete-btn').addEventListener('click', (e) => {
    markLessonComplete(lesson.id, lastQuizScore);
    e.target.textContent = 'Completed ✓';
  });

  setLastVisited(lesson.id);

  if (typeof initScrollReveal === 'function') initScrollReveal();
}

const TOOLTIP_TERMS = {
  'general-purpose programming language':
    'A programming language designed to build many different types of software rather than being limited to one specific task. Python can be used for web development, automation, artificial intelligence, games, data analysis, and much more.',
  'high-level programming language':
    'A programming language that uses human-readable syntax and hides the complex details of computer hardware. Unlike low-level languages such as Assembly or Machine Code, high-level languages are easier to write, read, debug, and maintain.',
  indentation:
    'The spaces or tabs placed at the beginning of a line of code to define its structure. In Python, indentation is part of the language\'s syntax and is used to group statements into blocks, such as the code inside loops, functions, and conditional statements.',
  'interpreted language':
    'A language whose code is executed by an interpreter one statement at a time instead of being fully translated into machine code before execution. This makes development faster and debugging easier, although execution may be slower than compiled languages.',
  'procedural programming':
    'A programming paradigm that organizes code into procedures or functions that execute a sequence of instructions. Programs are built by dividing tasks into smaller, reusable steps that are called when needed.',
  'object-oriented programming (OOP)':
    'A programming paradigm that models programs using objects, which combine data (attributes) and behavior (methods). OOP promotes code reuse, organization, and maintainability through concepts such as classes, inheritance, encapsulation, and polymorphism.',
  'functional programming':
    'A programming paradigm that focuses on writing programs using functions as the primary building blocks. It emphasizes immutable data, avoiding side effects, and treating functions as values that can be passed, stored, and returned.',
  'standard library':
    'A collection of built-in modules and packages that come with Python and provide ready-made functionality for common tasks such as working with files, mathematics, dates, networking, and operating system features without requiring additional installation.',
  'automatic memory management':
    'A feature in which Python automatically allocates and releases memory for objects as they are created and no longer needed. This is primarily handled through reference counting and a garbage collector, reducing the need for manual memory management.',
};

function renderPracticeGroup(label, badgeClass, items) {
  return `
    <div class="practice-group">
      <h4><span class="badge ${badgeClass}">${label}</span></h4>
      ${
        items.length
          ? `<ol>${items.map((i) => `<li>${escapeHtmlSafe(i)}</li>`).join('')}</ol>`
          : '<p class="lesson-placeholder-note">Problems will be added later.</p>'
      }
    </div>
  `;
}

function renderMarkdown(markdown) {
  if (!markdown) return '';

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');

  const formatInline = (text) =>
    escapeHtmlSafe(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

  const attachTooltips = (html) =>
    Object.entries(TOOLTIP_TERMS).reduce((result, [term, tip]) => {
      const safeTerm = escapeRegExp(escapeHtmlSafe(term));
      const safeTip = escapeHtmlSafe(tip);
      return result.replace(
        new RegExp(`<strong>(${safeTerm})</strong>`, 'gi'),
        `<strong><span class="term-tooltip" tabindex="0" data-tooltip="${safeTip}">$1</span></strong>`
      );
    }, html);

  const lines = markdown.split('\n');
  const htmlParts = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      htmlParts.push(`<pre><code${language ? ` class="language-${escapeHtmlSafe(language)}"` : ''}>${escapeHtmlSafe(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, '').trim());
        i += 1;
      }
      htmlParts.push(`<div class="callout">${formatInline(quoteLines.join(' '))}</div>`);
      continue;
    }

    if (trimmed.startsWith('# ')) {
      htmlParts.push(`<h1>${formatInline(trimmed.slice(2))}</h1>`);
      i += 1;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      htmlParts.push(`<h2>${formatInline(trimmed.slice(3))}</h2>`);
      i += 1;
      continue;
    }
    if (trimmed.startsWith('### ')) {
      htmlParts.push(`<h3>${formatInline(trimmed.slice(4))}</h3>`);
      i += 1;
      continue;
    }

    if (/^\d+\.\s/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i += 1;
      }
      htmlParts.push(`<ol>${items.map((item) => `<li>${formatInline(item)}</li>`).join('')}</ol>`);
      continue;
    }

    if (trimmed.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      htmlParts.push(`<ul>${items.map((item) => `<li>${formatInline(item)}</li>`).join('')}</ul>`);
      continue;
    }

    const paragraphLines = [];
    while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith('```') && !lines[i].trim().startsWith('>') && !lines[i].trim().startsWith('# ') && !lines[i].trim().startsWith('## ') && !lines[i].trim().startsWith('### ') && !lines[i].trim().startsWith('- ') && !/^\d+\.\s/.test(lines[i].trim())) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    htmlParts.push(`<p>${formatInline(paragraphLines.join(' '))}</p>`);
  }

  return attachTooltips(htmlParts.join(''));
}

function escapeHtmlSafe(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
