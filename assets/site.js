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
  function setToggleLabel(label, glyph) {
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    span.textContent = glyph;
    toggle.replaceChildren(document.createTextNode(`${label} `), span);
  }
  function closeMenu(returnFocus = false) {
    const wasOpen = toggle.getAttribute('aria-expanded') === 'true';
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    setToggleLabel('Menu', '☰');
    if (wasOpen && returnFocus) toggle.focus();
  }
  closeMenu();
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    setToggleLabel(open ? 'Close' : 'Menu', open ? '×' : '☰');
  });
  links.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(true); });
  document.addEventListener('click', event => { if (!event.target.closest('.nav-inner')) closeMenu(); });
  matchMedia('(min-width: 721px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  // Interactive Homepage Solution Switcher (zero-scroll intent matching)
  const tabs = Array.from(document.querySelectorAll('[data-intent-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-intent-panel]'));
  const briefSelects = Array.from(document.querySelectorAll('[data-brief-service]'));
  function activateIntent(slug, focusTab = false) {
    if (!tabs.length) return;
    const exists = tabs.some(t => t.dataset.intentTab === slug);
    const active = exists ? slug : tabs[0].dataset.intentTab;
    tabs.forEach(tab => {
      const match = tab.dataset.intentTab === active;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', String(match));
      tab.tabIndex = match ? 0 : -1;
      if (match && focusTab) tab.focus();
    });
    panels.forEach(panel => {
      panel.hidden = panel.dataset.intentPanel !== active;
    });
    briefSelects.forEach(sel => { sel.value = active; });
  }
  if (tabs.length) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateIntent(tab.dataset.intentTab));
      tab.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); activateIntent(tabs[(idx + 1) % tabs.length].dataset.intentTab, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); activateIntent(tabs[(idx - 1 + tabs.length) % tabs.length].dataset.intentTab, true); }
      });
    });
    const pickButtons = document.querySelectorAll('[data-pick-service]');
    pickButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.pickService;
        briefSelects.forEach(sel => { sel.value = slug; });
        const textarea = document.querySelector('[data-brief-form] textarea[name="message"]');
        if (textarea) setTimeout(() => textarea.focus({ preventScroll: true }), 250);
      });
    });
  }

  // Project category filtering on /projects/
  const filterButtons = Array.from(document.querySelectorAll('[data-project-filters] [data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-project-grid] .project-card'));
  if (filterButtons.length && cards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.filter;
        filterButtons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        cards.forEach(c => { c.hidden = cat !== 'all' && c.dataset.category !== cat; });
      });
    });
  }

  // Pre-select service on /contact/?service=...
  const params = new URLSearchParams(location.search);
  const presetService = params.get('service');
  if (presetService && briefSelects.length) {
    briefSelects.forEach(sel => {
      if (Array.from(sel.options).some(o => o.value === presetService)) sel.value = presetService;
    });
  }

  // Project Brief Form (supports optional Web3Forms key + guaranteed Gmail Web / mailto / Copy fallback)
  document.querySelectorAll('[data-brief-form]').forEach(form => {
    const resultBox = form.querySelector('[data-brief-result]');
    const statusText = form.querySelector('[data-brief-status]');
    const previewBox = form.querySelector('[data-brief-preview]');
    const gmailLink = form.querySelector('[data-brief-gmail]');
    const mailtoLink = form.querySelector('[data-brief-mailto]');
    const copyBriefBtn = form.querySelector('[data-brief-copy]');
    const email = form.dataset.email;
    const web3Key = form.dataset.web3forms;
    let formattedBrief = '';

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const sender = String(data.get('email') || '').trim();
      const svcSelect = form.querySelector('select[name="service"]');
      const serviceLabel = svcSelect ? svcSelect.options[svcSelect.selectedIndex].text : 'Project';
      const budget = String(data.get('budget') || '').trim();
      const message = String(data.get('message') || '').trim();
      const subject = `Project Inquiry: ${serviceLabel} (${name})`;
      const lines = [
        `Hi Yogesh,`,
        ``,
        `Name: ${name}`,
        `Reply Email: ${sender}`,
        `Project Area: ${serviceLabel}`
      ];
      if (budget) lines.push(`Timeline / Budget: ${budget}`);
      lines.push('', 'Project Goal:', message);
      formattedBrief = lines.join('\n');

      const q = `to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBrief)}`;
      gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&${q}`;
      mailtoLink.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBrief)}`;
      if (previewBox) previewBox.textContent = formattedBrief;

      if (web3Key && !data.get('botcheck')) {
        statusText.textContent = 'Sending your brief...';
        resultBox.hidden = false;
        try {
          const payload = { access_key: web3Key, subject, name, email: sender, service: serviceLabel, budget, message };
          const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
          const json = await res.json();
          if (json.success) {
            statusText.textContent = `Sent! Your inquiry for "${serviceLabel}" was delivered to ${email}. A copy is saved below.`;
            form.reset();
            return;
          }
        } catch {}
      }
      statusText.textContent = `Brief prepared for "${serviceLabel}". One last step: choose Gmail Web, your Email App, or Copy below to send:`;
      resultBox.hidden = false;
      gmailLink.focus();
    });

    if (copyBriefBtn && navigator.clipboard) {
      copyBriefBtn.addEventListener('click', async () => {
        const live = document.querySelector('#copy-status');
        try {
          await navigator.clipboard.writeText(`${formattedBrief}\n\nSend to: ${email}`);
          copyBriefBtn.textContent = 'Brief copied';
          if (live) live.textContent = 'Project brief copied to clipboard.';
        } catch {
          if (live) live.textContent = 'Copy unavailable.';
        }
        setTimeout(() => { copyBriefBtn.textContent = 'Copy Brief Text'; if (live) live.textContent = ''; }, 2500);
      });
    }
  });

  document.querySelectorAll('[data-copy-email]').forEach(emailButton => {
    if (!navigator.clipboard) return;
    emailButton.hidden = false;
    const defaultLabel = emailButton.textContent;
    emailButton.addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(emailButton.dataset.copyEmail);
        status.textContent = 'Email address copied.';
        emailButton.textContent = 'Email copied';
      } catch { status.textContent = 'Copy unavailable. Use the email link directly.'; }
      setTimeout(() => { emailButton.textContent = defaultLabel; status.textContent = ''; }, 2500);
    });
  });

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
        status.textContent = 'Code selected. Use your device copy action.';
      }
      setTimeout(() => { button.textContent = 'Copy'; status.textContent = ''; }, 2500);
    });
  });
})();
