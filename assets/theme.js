(() => {
  let choice;
  try { choice = localStorage.getItem('axyon-theme'); } catch {}
  if (choice !== 'light' && choice !== 'dark') {
    choice = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.studioTheme = choice;
})();
