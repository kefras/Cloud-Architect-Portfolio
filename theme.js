/* Load before CSS to avoid flashing the wrong theme; storage may be blocked. */
(() => {
  document.documentElement.classList.add('js');
  let theme = 'dark';
  try {
    theme =
      localStorage.getItem('portfolio-theme') ||
      'dark';
  } catch (_) {
    /* use the default */
  }
  document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
})();

/* One delegated handler, so the toggle works even if another script fails. */
document.addEventListener('click', (event) => {
  const button = event.target.closest('#themeToggle');
  if (!button) return;
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  button.setAttribute('aria-label', `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`);
  try {
    localStorage.setItem('portfolio-theme', next);
  } catch (_) {
    /* theme still works */
  }
});
