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

  const SERVICE_ALIASES = {
    'trading-fintech-tools': 'broker-api-trading-apps',
    'workflow-automation': 'chrome-extensions',
    'custom-web-apps': 'fast-seo-websites',
    'static-business-sites': 'fast-seo-websites',
    'travel-software': 'travel-cms-automation',
    'web-seo-cms': 'travel-cms-automation',
    'ai-finance-apps': 'custom-web-ios-app',
    'ios-privacy-apps': 'custom-web-ios-app',
    'extensions-custom-apps': 'chrome-extensions'
  };
  const resolveService = slug => SERVICE_ALIASES[slug] || slug;

  // Interactive 3-Pillar Switcher (HTML renders all panels; CSS toggles active panel when .js is present)
  const tabs = Array.from(document.querySelectorAll('[data-intent-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-intent-panel]'));
  const briefSelects = Array.from(document.querySelectorAll('[data-brief-service]'));
  function activateIntent(slug, focusTab = false) {
    if (!tabs.length) return;
    const active = tabs.some(t => t.dataset.intentTab === slug) ? slug : tabs[0].dataset.intentTab;
    tabs.forEach(tab => {
      const match = tab.dataset.intentTab === active;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', String(match));
      tab.tabIndex = match ? 0 : -1;
      if (match && focusTab) tab.focus();
    });
    panels.forEach(panel => {
      panel.classList.toggle('is-active', panel.dataset.intentPanel === active);
    });
    const mapped = resolveService(active);
    briefSelects.forEach(sel => {
      if (Array.from(sel.options).some(o => o.value === mapped)) sel.value = mapped;
    });
  }
  if (tabs.length) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateIntent(tab.dataset.intentTab));
      tab.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); activateIntent(tabs[(idx + 1) % tabs.length].dataset.intentTab, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); activateIntent(tabs[(idx - 1 + tabs.length) % tabs.length].dataset.intentTab, true); }
      });
    });
  }

  document.querySelectorAll('[data-pick-service]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mapped = resolveService(btn.dataset.pickService);
      briefSelects.forEach(sel => {
        if (Array.from(sel.options).some(o => o.value === mapped)) sel.value = mapped;
      });
      const input = document.querySelector('[data-brief-form] input[name="name"]');
      if (input) setTimeout(() => input.focus({ preventScroll: true }), 250);
    });
  });

  // Currency toggle & tier pre-selection
  const currencyButtons = Array.from(document.querySelectorAll('[data-currency-toggle] [data-currency]'));
  const applyCurrency = mode => {
    currencyButtons.forEach(b => {
      const active = b.dataset.currency === mode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-price-row]').forEach(row => {
      const inr = row.querySelector('[data-price-inr]');
      const sep = row.querySelector('[data-price-sep]');
      const usd = row.querySelector('[data-price-usd]');
      if (inr) inr.hidden = mode === 'usd';
      if (usd) usd.hidden = mode === 'inr';
      if (sep) sep.hidden = mode !== 'both';
    });
    const label = mode === 'inr' ? 'INR' : mode === 'usd' ? 'USD' : 'INR+USD';
    document.querySelectorAll('input[name="currency_pref"]').forEach(el => { el.value = label; });
  };
  if (currencyButtons.length) {
    currencyButtons.forEach(btn => btn.addEventListener('click', () => applyCurrency(btn.dataset.currency)));
  }
  document.querySelectorAll('[data-pick-tier]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tier = btn.dataset.pickTier;
      document.querySelectorAll('input[name="pricing_tier"]').forEach(el => { el.value = tier; });
      document.querySelectorAll('[data-brief-budget]').forEach(sel => {
        if (Array.from(sel.options).some(o => o.value === tier)) sel.value = tier;
      });
    });
  });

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

  // Persist GCLID & UTM attribution across session navigation
  const params = new URLSearchParams(location.search);
  let attr = {};
  try { attr = JSON.parse(sessionStorage.getItem('portfolio-attr') || '{}'); } catch {}
  for (const key of ['gclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term']) {
    const val = params.get(key);
    if (val) attr[key] = val;
  }
  if (!attr.landing_page) attr.landing_page = location.pathname;
  if (!attr.referrer && document.referrer) attr.referrer = document.referrer;
  try { sessionStorage.setItem('portfolio-attr', JSON.stringify(attr)); } catch {}

  const presetService = resolveService(params.get('service') || '');
  if (presetService && briefSelects.length) {
    briefSelects.forEach(sel => {
      if (Array.from(sel.options).some(o => o.value === presetService)) sel.value = presetService;
    });
  }

  // Video facade (click-to-play only — protects LCP)
  document.querySelectorAll('[data-video-facade]').forEach(box => {
    const btn = box.querySelector('[data-video-play]');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const url = box.dataset.videoUrl || '';
      const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      let mediaEl;
      if (yt) {
        mediaEl = document.createElement('iframe');
        mediaEl.src = `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
        mediaEl.title = 'Product walkthrough video';
        mediaEl.allow = 'autoplay; encrypted-media; picture-in-picture';
        mediaEl.allowFullscreen = true;
      } else {
        mediaEl = document.createElement('video');
        mediaEl.src = url;
        mediaEl.controls = true;
        mediaEl.autoplay = true;
        mediaEl.playsInline = true;
      }
      mediaEl.className = 'video-embed';
      box.replaceChildren(mediaEl);
    });
  });

  // 2-Step Save-First, Enrich-Second Brief Form
  const validContact = value => {
    const v = String(value || '').trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || (v.replace(/\D/g, '').length >= 7 && /^[+\d\s().-]{7,25}$/.test(v));
  };

  document.querySelectorAll('[data-brief-form]').forEach(form => {
    const step1 = form.querySelector('[data-brief-step1]');
    const step2 = form.querySelector('[data-brief-step2]');
    const statusText = form.querySelector('[data-brief-status]');
    const fallbackBox = form.querySelector('[data-brief-fallback]');
    const fallbackNote = form.querySelector('[data-fallback-note]');
    const previewBox = form.querySelector('[data-brief-preview]');
    const gmailLink = form.querySelector('[data-brief-gmail]');
    const mailtoLink = form.querySelector('[data-brief-mailto]');
    const copyBriefBtn = form.querySelector('[data-brief-copy]');
    const step1Btn = form.querySelector('[data-brief-submit]');
    const step2Btn = form.querySelector('[data-step2-submit]');
    const waStep2 = form.querySelector('[data-step2-wa]');
    const chips = Array.from(form.querySelectorAll('[data-stage-chip]'));

    const email = form.dataset.email;
    const leadEndpoint = form.dataset.leadEndpoint || '';
    const web3Key = form.dataset.web3forms || '';

    for (const [k, v] of Object.entries(attr)) {
      const hidden = form.querySelector(`input[name="${k}"]`);
      if (hidden && v) hidden.value = v;
    }
    const convInput = form.querySelector('input[name="conversion_page"]');
    if (convInput) convInput.value = location.pathname;

    let leadId = '';
    let updateToken = '';
    let formattedBrief = '';

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const next = chip.getAttribute('aria-pressed') !== 'true';
        chip.setAttribute('aria-pressed', String(next));
        chip.classList.toggle('is-active', next);
      });
    });

    function buildFormattedBrief() {
      const data = new FormData(form);
      const svcSelect = form.querySelector('select[name="service"]');
      const serviceLabel = svcSelect ? svcSelect.options[svcSelect.selectedIndex].text : 'Project';
      const name = String(data.get('name') || '').trim();
      const contact = String(data.get('contact') || '').trim();
      const budget = String(data.get('budget') || '').trim();
      const channel = String(data.get('preferredChannel') || '').trim();
      const message = String(data.get('message') || '').trim();
      const stages = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.dataset.stageChip);
      const lines = ['Hi Yogesh,', '', `Name: ${name}`, `Contact: ${contact}`, `Project Area: ${serviceLabel}`];
      if (stages.length) lines.push(`Starting Stage: ${stages.join(', ')}`);
      if (budget) lines.push(`Budget / Tier: ${budget}`);
      if (channel) lines.push(`Preferred Channel: ${channel}`);
      if (message) lines.push('', 'Requirements:', message);
      if (attr.gclid) lines.push(`Attribution GCLID: ${attr.gclid}`);
      formattedBrief = lines.join('\n');
      const subject = `Project Inquiry: ${serviceLabel} (${name})`;
      const q = `to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBrief)}`;
      if (gmailLink) gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&${q}`;
      if (mailtoLink) mailtoLink.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBrief)}`;
      if (previewBox) previewBox.textContent = formattedBrief;
      if (waStep2) {
        const base = waStep2.href.split('?')[0];
        waStep2.href = `${base}?text=${encodeURIComponent(formattedBrief)}`;
      }
      return { serviceLabel, name, contact, budget, channel, message, stages, subject };
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (form.querySelector('input[name="botcheck"]')?.checked) return;
      const contactInput = form.querySelector('input[name="contact"]');
      const nameInput = form.querySelector('input[name="name"]');
      if (!nameInput || nameInput.value.trim().length < 2) { nameInput?.focus(); return; }
      if (!contactInput || !validContact(contactInput.value)) {
        contactInput?.setCustomValidity('Enter a valid email address or WhatsApp/phone number.');
        contactInput?.reportValidity();
        contactInput?.setCustomValidity('');
        return;
      }

      const data = new FormData(form);
      const brief = buildFormattedBrief();
      const turnstileToken = String(data.get('cf-turnstile-response') || '').trim();
      const payload = {
        name: brief.name,
        contact: brief.contact,
        service: String(data.get('service') || ''),
        pricing_tier: String(data.get('pricing_tier') || ''),
        currency_pref: String(data.get('currency_pref') || 'INR+USD'),
        gclid: String(data.get('gclid') || ''),
        utm_source: String(data.get('utm_source') || ''),
        utm_medium: String(data.get('utm_medium') || ''),
        utm_campaign: String(data.get('utm_campaign') || ''),
        utm_term: String(data.get('utm_term') || ''),
        landing_page: String(data.get('landing_page') || ''),
        conversion_page: String(data.get('conversion_page') || ''),
        referrer: String(data.get('referrer') || ''),
        turnstileToken
      };

      if (step1Btn) step1Btn.disabled = true;
      let savedRemote = false;

      if (leadEndpoint) {
        try {
          const res = await fetch(leadEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const json = await res.json().catch(() => ({}));
          if (res.ok && json.ok) {
            leadId = json.leadId || '';
            updateToken = json.updateToken || '';
            savedRemote = true;
          }
        } catch {}
      } else if (web3Key) {
        try {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ access_key: web3Key, subject: brief.subject, ...payload })
          });
          const json = await res.json().catch(() => ({}));
          if (json.success) savedRemote = true;
        } catch {}
      }

      if (step1Btn) step1Btn.disabled = false;
      step1.hidden = true;
      step2.hidden = false;

      if (savedRemote) {
        statusText.textContent = `✓ Received! Thanks ${brief.name} — I will review your request and typically reply within 1 business day.`;
        if (fallbackBox) fallbackBox.hidden = true;
      } else {
        statusText.textContent = `Step 1 ready for "${brief.serviceLabel}". Add optional details below, then send in one click:`;
        if (fallbackBox) fallbackBox.hidden = false;
      }
      step2.querySelector('textarea, select')?.focus({ preventScroll: true });
    });

    if (step2Btn) {
      step2Btn.addEventListener('click', async () => {
        const brief = buildFormattedBrief();
        if (leadId && updateToken && leadEndpoint) {
          step2Btn.disabled = true;
          try {
            const res = await fetch(leadEndpoint, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                leadId,
                updateToken,
                stages: brief.stages,
                budget: brief.budget,
                preferredChannel: brief.channel,
                message: brief.message
              })
            });
            const json = await res.json().catch(() => ({}));
            if (res.ok && json.ok) {
              statusText.textContent = `✓ Project insights saved! I have everything needed to send a tailored plan via ${brief.channel || 'email'}.`;
              step2Btn.textContent = 'Insights Saved ✓';
              return;
            }
          } catch {}
          step2Btn.disabled = false;
        }
        if (fallbackBox) fallbackBox.hidden = false;
        if (fallbackNote) fallbackNote.textContent = 'Brief updated with your insights! Choose Gmail, your Email App, or Copy below:';
        gmailLink?.focus();
      });
    }

    if (copyBriefBtn && navigator.clipboard) {
      copyBriefBtn.addEventListener('click', async () => {
        buildFormattedBrief();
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

  // Sticky bottom CTA strictly on long (>300vh / >3 screens) pages with session dismiss
  const sticky = document.querySelector('[data-sticky-cta]');
  if (sticky) {
    const closeBtn = sticky.querySelector('[data-sticky-close]');
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('sticky-dismissed') === '1'; } catch {}
    const syncSticky = () => {
      if (dismissed) { sticky.hidden = true; return; }
      const isLongPage = document.documentElement.scrollHeight > window.innerHeight * 3;
      const pastFold = window.scrollY > 420;
      const nearFooter = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 280;
      sticky.hidden = !(isLongPage && pastFold && !nearFooter);
    };
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        dismissed = true;
        try { sessionStorage.setItem('sticky-dismissed', '1'); } catch {}
        sticky.hidden = true;
      });
    }
    window.addEventListener('scroll', syncSticky, { passive: true });
    window.addEventListener('resize', syncSticky, { passive: true });
    syncSticky();
  }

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

  // Deferred Microsoft Clarity loader (respects DNT / GPC privacy signals)
  const clarityId = document.body.dataset.clarityId;
  const optOut = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  if (clarityId && !optOut && /^[a-z0-9]{6,20}$/i.test(clarityId)) {
    const loadClarity = () => {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.clarity.ms/tag/${clarityId}`;
      document.head.appendChild(s);
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(loadClarity);
    else window.addEventListener('load', () => setTimeout(loadClarity, 400));
  }
})();
