(() => {
  const root = document.documentElement;
  const translations = window.axyonTranslations;
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function displayLanguage(code) {
    if (!Object.hasOwn(translations, code)) code = 'tr';
    const strings = translations[code];
    root.lang = code;
    root.dir = code === 'ar' ? 'rtl' : 'ltr';
    language.value = code;
    document.querySelectorAll('[data-copy]').forEach(el => {
      el.textContent = strings[el.dataset.copy];
    });
    document.querySelectorAll('[data-alt]').forEach(el => {
      el.alt = strings[el.dataset.alt];
    });
    document.querySelectorAll('[data-label]').forEach(el => {
      el.setAttribute('aria-label', strings[el.dataset.label]);
    });
    const legalLanguage = ['tr', 'en', 'ar'].includes(code) ? code : 'en';
    document.querySelectorAll('[data-legal-lang]').forEach(el => {
      el.hidden = el.dataset.legalLang !== legalLanguage;
    });
  }

  if (language && translations) {
    displayLanguage(read('axyon-language') || 'tr');
    language.addEventListener('change', () => {
      displayLanguage(language.value);
      save('axyon-language', language.value);
    });
  }

  if (theme) {
    theme.value = root.dataset.studioTheme;
    theme.addEventListener('change', () => {
      root.dataset.studioTheme = theme.value;
      save('axyon-theme', theme.value);
    });
  }

})();
