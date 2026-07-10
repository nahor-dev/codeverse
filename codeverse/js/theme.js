/**
 * theme.js
 * Handles dark/light theme toggling and persistence.
 * NOTE: the *initial* theme application (before paint) happens via a tiny
 * inline script in <head> on every page — see docs/SCHEMA-note. This file
 * only wires up the toggle button after DOM is ready.
 */

const THEME_KEY = 'codeverse_theme';

function getStoredTheme() {
  return localStorage.getItem(THEME_KEY);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
}

function initThemeToggle() {
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });
}

document.addEventListener('DOMContentLoaded', initThemeToggle);
