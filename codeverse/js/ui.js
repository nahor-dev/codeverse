/**
 * ui.js
 * Small shared UI behaviors used across pages: scroll-reveal animation,
 * mobile nav toggle, and the hero typewriter effect.
 */

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el, i) => {
    el.style.setProperty('--stagger-index', i % 6);
    observer.observe(el);
  });
}

function initMobileNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-main-nav]');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('is-open');
    const expanded = nav.classList.contains('is-open');
    toggle.setAttribute('aria-expanded', String(expanded));
  });
}

/**
 * Typewriter effect for the homepage hero code panel.
 * Types out a short snippet, then leaves a blinking caret.
 */
function initHeroTypewriter() {
  const el = document.querySelector('[data-typewriter]');
  if (!el) return;

  const lines = [
    { text: '<span class="tok-kw">def</span> <span class="tok-fn">greet</span>(name):', pause: 200 },
    { text: '    <span class="tok-kw">return</span> <span class="tok-str">f"Hello, {name}!"</span>', pause: 200 },
    { text: '', pause: 100 },
    { text: '<span class="tok-com"># Your first program starts here</span>', pause: 200 },
    { text: '<span class="tok-fn">print</span>(<span class="tok-fn">greet</span>(<span class="tok-str">"World"</span>))', pause: 0 },
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.innerHTML = lines.map((l) => l.text).join('\n');
    return;
  }

  let output = '';
  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) {
      el.innerHTML = output + '<span class="typewriter-caret">&nbsp;</span>';
      return;
    }
    const line = lines[lineIndex];
    let charIndex = 0;
    const plain = line.text;

    function typeChar() {
      if (charIndex <= plain.length) {
        el.innerHTML = output + plain.slice(0, charIndex) + '<span class="typewriter-caret">&nbsp;</span>';
        charIndex += 2; // small batches for snappier typing
        setTimeout(typeChar, 14);
      } else {
        output += plain + '\n';
        lineIndex += 1;
        setTimeout(typeLine, line.pause);
      }
    }
    typeChar();
  }

  typeLine();
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initMobileNav();
  initHeroTypewriter();
});
