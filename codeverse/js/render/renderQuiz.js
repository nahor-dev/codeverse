/**
 * renderQuiz.js
 * Renders a multiple-choice quiz with instant feedback, explanations,
 * a final score, and a retry option. Calls onComplete(score) when the
 * learner finishes so the lesson page can persist it via progress.js.
 */

function mountQuiz(containerSelector, quizItems, onComplete) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  if (!quizItems || quizItems.length === 0) {
    container.innerHTML = '<p class="lesson-placeholder-note">Quiz for this lesson will be added later.</p>';
    return;
  }

  let currentIndex = 0;
  let correctCount = 0;
  const answered = new Array(quizItems.length).fill(false);

  function renderQuestion() {
    const item = quizItems[currentIndex];
    const optionsHtml = item.options
      .map(
        (opt, i) => `
        <li>
          <label class="quiz-option" data-option-index="${i}">
            <input type="radio" name="quiz-option" value="${i}">
            <span>${opt}</span>
          </label>
        </li>`
      )
      .join('');

    container.innerHTML = `
      <div class="quiz-card">
        <div class="badge badge-neutral" style="margin-bottom: 12px;">Question ${currentIndex + 1} of ${quizItems.length}</div>
        <p class="quiz-question">${item.question}</p>
        <ul class="quiz-options">${optionsHtml}</ul>
        <div class="quiz-explanation" data-explanation></div>
        <div style="display:flex; gap: 12px; margin-top: 16px;">
          <button class="btn btn-primary" data-check-answer>Check answer</button>
          <button class="btn btn-secondary" data-next-question style="display:none;">
            ${currentIndex === quizItems.length - 1 ? 'See score' : 'Next question'}
          </button>
        </div>
      </div>
    `;

    const checkBtn = container.querySelector('[data-check-answer]');
    const nextBtn = container.querySelector('[data-next-question]');
    const explanationBox = container.querySelector('[data-explanation]');

    checkBtn.addEventListener('click', () => {
      const selected = container.querySelector('input[name="quiz-option"]:checked');
      if (!selected) return;
      const selectedIndex = Number(selected.value);
      const options = container.querySelectorAll('.quiz-option');

      options.forEach((optEl, i) => {
        if (i === item.correctIndex) optEl.classList.add('is-correct');
        else if (i === selectedIndex) optEl.classList.add('is-incorrect');
      });

      if (selectedIndex === item.correctIndex && !answered[currentIndex]) {
        correctCount += 1;
      }
      answered[currentIndex] = true;

      explanationBox.textContent = item.explanation;
      explanationBox.classList.add('is-visible');
      checkBtn.style.display = 'none';
      nextBtn.style.display = 'inline-flex';
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < quizItems.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        renderScore();
      }
    });
  }

  function renderScore() {
    const total = quizItems.length;
    container.innerHTML = `
      <div class="quiz-card quiz-summary">
        <p class="lesson-meta" style="justify-content:center;">Quiz complete</p>
        <div class="quiz-score">${correctCount} / ${total}</div>
        <p>You got ${correctCount} out of ${total} questions correct.</p>
        <button class="btn btn-secondary" data-retry-quiz>Retry quiz</button>
      </div>
    `;
    container.querySelector('[data-retry-quiz]').addEventListener('click', () => {
      currentIndex = 0;
      correctCount = 0;
      answered.fill(false);
      renderQuestion();
    });

    if (typeof onComplete === 'function') {
      onComplete({ correct: correctCount, total });
    }
  }

  renderQuestion();
}
