// Runs in <head>, so the right theme is set before anything is drawn.
const root = document.documentElement;
const deviceDark = matchMedia('(prefers-color-scheme: dark)');
root.classList.add('js');

// Storage can be blocked, for example in private browsing
let choice = null;
try { choice = localStorage.getItem('theme'); } catch { /* follow the device */ }

function applyTheme() {
  const dark = choice ? choice === 'dark' : deviceDark.matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#1b2049' : '#ffffff';
  const button = document.querySelector('.theme');
  if (button) {
    button.textContent = dark ? 'Light' : 'Dark';
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
}
applyTheme();
deviceDark.addEventListener('change', applyTheme);

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme');
  button.hidden = false;
  applyTheme();
  button.addEventListener('click', () => {
    choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', choice); } catch { /* lasts for this page only */ }
    applyTheme();
  });

  // Follow the bill: each step shows its own screen
  const steps = [...document.querySelectorAll('.steps button')];
  const show = current => steps.forEach(step => {
    const on = step === current;
    step.setAttribute('aria-pressed', on);
    document.getElementById(step.getAttribute('aria-controls')).classList.toggle('is-on', on);
  });
  steps.forEach(step => step.addEventListener('click', () => show(step)));
  show(steps[0]);
});
