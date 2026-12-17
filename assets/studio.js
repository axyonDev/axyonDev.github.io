(() => {
  const root = document.documentElement;
  const translations = window.axyonTranslations;
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');


  const menuNames = {tr:'Menü',en:'Menu',ar:'القائمة',es:'Menú','pt-BR':'Menu',de:'Menü',fr:'Menu',ja:'メニュー',it:'Menu',ko:'메뉴'};
  const mast = document.querySelector('.masthead .mast-inner');
  const nav = mast?.querySelector('nav');
  const controls = mast?.querySelector('.controls');
  let menuButton, themeButton;

  function labelMobileButtons() {
    const code = root.lang;
    menuButton?.setAttribute('aria-label', menuNames[code] || menuNames.tr);
    themeButton?.setAttribute('aria-label', translations?.[code]?.dark || 'Koyu tema');
  }

  function syncMobileTheme() {
    themeButton?.setAttribute('aria-pressed', String(root.dataset.studioTheme === 'dark'));
  }

  if (nav && controls) {
    const actions = document.createElement('div');
    actions.className = 'mobile-header-actions';
    const button = (name, icon) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'mobile-header-button ' + name;
      el.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon + '</svg>';
      actions.append(el);
      return el;
    };
    if (theme) {
      themeButton = button('mobile-theme-toggle',
        '<path class="moon-icon" d="M20.8 14.4A9 9 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4Z"/><g class="sun-icon"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g>');
      theme.closest('label')?.classList.add('desktop-theme-control');
      themeButton.addEventListener('click', () => {
        theme.value = root.dataset.studioTheme === 'dark' ? 'light' : 'dark';
        theme.dispatchEvent(new Event('change', {bubbles:true}));
      });
    }
    menuButton = button('mobile-menu-toggle', '<path d="M4 6h16M4 12h16M4 18h16"/>');
    nav.id ||= 'studio-main-nav';
    controls.id ||= 'studio-header-controls';
    menuButton.setAttribute('aria-controls', nav.id + ' ' + controls.id);
    function setOpen(open) {
      mast.dataset.menuOpen = String(open);
      menuButton.setAttribute('aria-expanded', String(open));
    }
    const smallScreen = window.matchMedia('(max-width: 740px)');
    setOpen(false);
    menuButton.addEventListener('click', () => setOpen(mast.dataset.menuOpen !== 'true'));
    mast.addEventListener('keydown', event => {
      if (event.key === 'Escape' && smallScreen.matches && mast.dataset.menuOpen === 'true') {
        setOpen(false);
        menuButton.focus();
      }
    });
    nav.addEventListener('click', event => {
      if (smallScreen.matches && event.target.closest('a')) setOpen(false);
    });
    smallScreen.addEventListener?.('change', () => setOpen(false));
    labelMobileButtons();
    syncMobileTheme();
    mast.insertBefore(actions, nav);
    mast.classList.add('mobile-header-ready');
  }

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function displayLanguage(code) {
    if (!Object.hasOwn(translations, code)) code = 'tr';
    const strings = translations[code];
    const phrase = key => strings[key] ?? translations.tr?.[key];
    root.lang = code;
    root.dir = code === 'ar' ? 'rtl' : 'ltr';
    labelMobileButtons();
    language.value = code;
    document.querySelectorAll('[data-copy]').forEach(el => {
      const value = phrase(el.dataset.copy);
      if (typeof value === 'string' && value.trim()) el.textContent = value;
    });
    document.querySelectorAll('[data-alt]').forEach(el => {
      const value = phrase(el.dataset.alt);
      if (typeof value === 'string' && value.trim()) el.alt = value;
    });
    document.querySelectorAll('[data-label]').forEach(el => {
      const value = phrase(el.dataset.label);
      if (typeof value === 'string' && value.trim()) el.setAttribute('aria-label', value);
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
      syncMobileTheme();
      save('axyon-theme', theme.value);
    });
  }

})();
