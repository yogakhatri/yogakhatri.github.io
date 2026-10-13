(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('[data-theme-toggle]');
  const media = matchMedia('(prefers-color-scheme: dark)');
  const modes = ['system', 'light', 'dark'];
  function updateTheme(preference) {
    const dark = preference === 'dark' || (preference === 'system' && media.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.themePreference = preference;
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0B0F14' : '#F8FAFC';
    const next = modes[(modes.indexOf(preference) + 1) % modes.length];
    themeButton.setAttribute('aria-label', `Color theme: ${preference}. Activate to use ${next} theme.`);
    themeButton.title = `Color theme: ${preference}`;
    themeButton.querySelector('.theme-label').textContent = preference[0].toUpperCase() + preference.slice(1);
  }
  updateTheme(root.dataset.themePreference || 'dark');
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    const next = modes[(modes.indexOf(root.dataset.themePreference) + 1) % modes.length];
    try { localStorage.setItem('portfolio-theme', next); } catch {}
    updateTheme(next);
  });
  media.addEventListener('change', () => updateTheme(root.dataset.themePreference));
  window.addEventListener('storage', event => {
    if (event.key === 'portfolio-theme') updateTheme(modes.includes(event.newValue) ? event.newValue : 'dark');
  });

  const toggle = document.querySelector('[data-nav-toggle]');
  const links = document.querySelector('#nav-links');
  toggle.hidden = false;
  function closeMenu(returnFocus = false) {
    const wasOpen = toggle.getAttribute('aria-expanded') === 'true';
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    if (wasOpen && returnFocus) toggle.focus();
  }
  closeMenu();
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
  links.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(true); });
  document.addEventListener('click', event => { if (!event.target.closest('.nav-inner')) closeMenu(); });
  matchMedia('(min-width: 721px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  const emailButton = document.querySelector('[data-copy-email]');
  if (emailButton && navigator.clipboard) {
    emailButton.hidden = false;
    emailButton.addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(emailButton.dataset.copyEmail);
        status.textContent = 'Email address copied.';
        emailButton.textContent = 'Email copied';
      } catch { status.textContent = 'Copy unavailable. Use the email link above.'; }
      setTimeout(() => { emailButton.textContent = 'Copy email address'; status.textContent = ''; }, 2500);
    });
  }

  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.closest('.code-block').querySelector('code');
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        status.textContent = 'Code copied to clipboard.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges(); selection.addRange(range);
        button.textContent = 'Selected';
        status.textContent = 'Code selected. Use your device’s copy action.';
      }
      setTimeout(() => { button.textContent = 'Copy'; status.textContent = ''; }, 2500);
    });
  });
})();
