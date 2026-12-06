import { escape as e, safeUrl, dateLabel } from './content.mjs';

const isExternal = href => /^https?:/i.test(href) || /^mailto:/i.test(href);
const link = (href, label, cls = 'text-link') => {
  const ext = isExternal(href);
  const arrow = `<span aria-hidden="true">${ext ? '↗' : '→'}</span>`;
  return `<a class="${cls}" href="${e(safeUrl(href))}"${/^https?:/i.test(href) ? ' rel="noopener noreferrer"' : ''}>${e(label)} ${arrow}</a>`;
};
const tags = items =>
  `<ul class="tags" aria-label="Technologies">${items.map(item => `<li>${e(item)}</li>`).join('')}</ul>`;

const whatsappHref = (site, text = 'Hi Yogesh, I would like to discuss a software project.') => {
  const digits = String(site.whatsapp || '').replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : '';
};

const headshotMarkup = (site, size = 'md') => {
  if (site.headshot?.src) {
    return `<img class="avatar avatar-${size}" src="${e(safeUrl(site.headshot.src))}" alt="${e(site.headshot.alt || `${site.name} portrait`)}" width="${site.headshot.width || 96}" height="${site.headshot.height || 96}" decoding="async">`;
  }
  return `<span class="avatar-monogram avatar-${size}" aria-hidden="true">YK</span>`;
};

const walkthroughMarkup = site => {
  if (!site.walkthroughVideo?.url) return '';
  const v = site.walkthroughVideo;
  const poster = v.poster || '/images/shoonya-analyst.jpg';
  return `<div class="video-facade" data-video-facade data-video-url="${e(safeUrl(v.url))}">
    <img src="${e(safeUrl(poster))}" alt="${e(v.title || 'Product and architecture walkthrough preview')}" width="1024" height="640" loading="lazy" decoding="async">
    <button type="button" class="video-play-btn" data-video-play aria-label="Play walkthrough video (${e(v.duration || '60-90s')})">
      <span class="play-icon" aria-hidden="true">▶</span>
      <span>Watch ${e(v.duration || '60–90s')} Walkthrough</span>
    </button>
  </div>`;
};

const imgResponsive = (p, sizes, { eager = false, decorative = false } = {}) => {
  const srcset = p.imageSmall ? ` srcset="${e(p.imageSmall)} 600w, ${e(p.image)} ${p.imageWidth}w" sizes="${sizes}"` : '';
  const loading = eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
  return `<img src="${e(p.image)}" alt="${decorative ? '' : e(p.imageAlt)}" width="${p.imageWidth}" height="${p.imageHeight}"${srcset}${loading}>`;
};

const projectCard = (p, eager = false) => `<article class="project-card" data-category="${e(p.category || 'web')}">
  <a class="project-image${p.portrait ? ' is-portrait' : ''}" href="/projects/${e(p.slug)}/" tabindex="-1" aria-hidden="true">${imgResponsive(p, '(max-width: 720px) calc(100vw - 40px), (max-width: 1224px) calc((100vw - 88px) / 2), 568px', { eager, decorative: true })}</a>
  <div class="project-body">
    <p class="project-meta">${e(p.kind)}</p>
    <h3><a href="/projects/${e(p.slug)}/">${e(p.name)}</a></h3>
    <p>${e(p.summary)}</p>
    ${tags(p.stack.slice(0, 3))}
    <div class="project-links">
      ${link(`/projects/${p.slug}/`, 'View case study')}
      ${p.live ? link(p.live, p.liveLabel || 'Live project') : p.repo ? link(p.repo, 'GitHub') : ''}
    </div>
  </div>
</article>`;

const guideCard = g => `<article class="guide-card">
  <div class="guide-icon" aria-hidden="true">↳</div>
  <div>
    <p class="eyebrow">${e(g.category)} <span> / ${g.minutes} min read</span></p>
    <h3><a href="/guides/${e(g.slug)}/">${e(g.title)}</a></h3>
    <p>${e(g.description)}</p>
    <div class="guide-bottom"><span>${e(g.platform)}</span><span>Updated ${dateLabel(g.updated)}</span></div>
  </div>
  <span class="guide-arrow" aria-hidden="true">→</span>
</article>`;

export const toolRow = t => `<article class="tool-row">
  <div>
    <p class="eyebrow">${e(t.category)}</p>
    <h3>${e(t.name)}</h3>
    <p>${e(t.description)}</p>
    <div class="tool-details"><span>${e(t.platform)}</span><span>${e(t.status)}</span></div>
    ${tags(t.stack)}
  </div>
  <div class="tool-actions">${link(t.href, t.action)}${t.secondary ? link(t.secondary.href, t.secondary.label) : ''}</div>
</article>`;

export const pageIntro = (label, title, description) =>
  `<header class="page-intro"><p class="eyebrow">${e(label)}</p><h1>${e(title)}</h1><p class="lead">${e(description)}</p></header>`;

const sectionHead = (number, kicker, title, href, label) =>
  `<div class="section-head"><div><p class="eyebrow">${number ? `<span class="section-number">${number}</span>` : ''}${e(kicker)}</p><h2>${e(title)}</h2></div>${href ? link(href, label) : ''}</div>`;

const expertise = site =>
  `<dl class="expertise-list">${site.skills.map(s => `<div><dt>${e(s.title)}</dt><dd>${e(s.items.join(', '))}</dd></div>`).join('')}</dl>`;

const serviceOptions = (defaultService = '') => {
  const opts = [
    ['broker-api-trading-apps', 'Broker API / Trading App (Shoonya, Upstox, Global)'],
    ['chrome-extensions', 'Chrome Extension / Gmail or Workflow Automation'],
    ['fast-seo-websites', 'Fast SEO Website or Static Business Site'],
    ['travel-cms-automation', 'Travel Agency CMS or Custom Operations CRM'],
    ['custom-web-ios-app', 'Custom Web / iOS App or Fix Existing Codebase'],
    ['other', 'Something else — help me scope']
  ];
  return opts.map(([val, label]) => `<option value="${e(val)}"${defaultService === val ? ' selected' : ''}>${e(label)}</option>`).join('');
};

export const briefFormHtml = (site, pricing, compact = false, defaultService = '') => {
  const waUrl = whatsappHref(site);
  const endpointAttr = site.leadEndpoint ? ` data-lead-endpoint="${e(site.leadEndpoint)}"` : '';
  const turnstileAttr = site.turnstileSiteKey ? ` data-turnstile-key="${e(site.turnstileSiteKey)}"` : '';
  const web3Attr = site.web3formsKey ? ` data-web3forms="${e(site.web3formsKey)}"` : '';
  const tiers = pricing?.tiers || [];
  const budgetOptions = tiers.map(t => `<option value="${e(t.budgetValue)}">${e(t.budgetValue)}</option>`).join('');

  return `<form class="brief-form${compact ? ' is-compact' : ''}" data-brief-form data-email="${e(site.email)}"${endpointAttr}${turnstileAttr}${web3Attr} action="mailto:${e(site.email)}" method="get">
    <div class="brief-step-1" data-brief-step1>
      <div class="step-header">
        <span class="step-badge">Step 1 of 2 · 30 sec</span>
        <span class="step-trust">Direct to Yogesh · No spam</span>
      </div>
      <div class="form-grid">
        <label class="field field-full">
          <span>What do you need built or fixed?</span>
          <select name="service" data-brief-service>${serviceOptions(defaultService)}</select>
        </label>
        <label class="field">
          <span>Your name</span>
          <input type="text" name="name" autocomplete="name" placeholder="Alex Rivera / Rahul Sharma" required>
        </label>
        <label class="field">
          <span>Email or WhatsApp number</span>
          <input type="text" name="contact" autocomplete="email" inputmode="email" placeholder="you@company.com or +91 98..." required>
        </label>
      </div>
      ${site.turnstileSiteKey ? `<div class="turnstile-slot" data-turnstile-widget data-sitekey="${e(site.turnstileSiteKey)}"></div>` : ''}
      <input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true">
      <input type="hidden" name="gclid" value="">
      <input type="hidden" name="utm_source" value="">
      <input type="hidden" name="utm_medium" value="">
      <input type="hidden" name="utm_campaign" value="">
      <input type="hidden" name="utm_term" value="">
      <input type="hidden" name="landing_page" value="">
      <input type="hidden" name="conversion_page" value="">
      <input type="hidden" name="referrer" value="">
      <input type="hidden" name="pricing_tier" value="">
      <input type="hidden" name="currency_pref" value="INR+USD">
      <div class="form-actions">
        <button class="button primary" type="submit" data-brief-submit>Get Scope &amp; Next Steps <span aria-hidden="true">→</span></button>
        ${waUrl ? `<a class="button secondary" href="${e(waUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : ''}
        ${site.bookingUrl ? link(site.bookingUrl, 'Book 15-min call', 'button secondary') : ''}
      </div>
    </div>

    <div class="brief-step-2" data-brief-step2 hidden aria-live="polite">
      <div class="step2-banner">
        <p class="brief-status" data-brief-status></p>
        <p class="step2-sub">Optional (20 sec): add context below so I can reply with relevant architecture &amp; cost notes.</p>
      </div>
      <div class="chip-group" role="group" aria-label="Starting situation">
        ${['New build from scratch', 'Fix / harden existing app', 'Replacing Excel / manual ops', 'Broker API / Static-IP', 'Exploring scope'].map(label => `<button type="button" class="stage-chip" data-stage-chip="${e(label)}" aria-pressed="false">${e(label)}</button>`).join('')}
      </div>
      <div class="form-grid">
        <label class="field">
          <span>Target investment tier</span>
          <select name="budget" data-brief-budget>
            <option value="">Not sure yet — suggest best fit</option>
            ${budgetOptions}
          </select>
        </label>
        <label class="field">
          <span>Preferred reply channel</span>
          <select name="preferredChannel">
            <option value="Email">Email</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="15-min Call">15-min Call</option>
          </select>
        </label>
        <label class="field field-full">
          <span>Goal, broker/API, or existing link</span>
          <textarea name="message" rows="${compact ? 2 : 3}" placeholder="Example: Fix OAuth & risk limits in existing trading script, Gmail invoice exporter, or fast Astro site..."></textarea>
        </label>
      </div>
      <div class="form-actions">
        <button class="button primary" type="button" data-step2-submit>Save Project Context <span aria-hidden="true">→</span></button>
        ${site.bookingUrl ? link(site.bookingUrl, 'Pick a 15-min Cal.com slot', 'button secondary') : ''}
        ${waUrl ? `<a class="button secondary" href="${e(waUrl)}" data-step2-wa target="_blank" rel="noopener noreferrer">Send on WhatsApp ↗</a>` : ''}
      </div>
      <div class="brief-fallback" data-brief-fallback hidden>
        <p class="fallback-note" data-fallback-note>Finish sending your brief in one click:</p>
        <pre class="brief-preview" data-brief-preview></pre>
        <div class="brief-send-options">
          <a class="button primary" href="mailto:${e(site.email)}" data-brief-gmail target="_blank" rel="noopener noreferrer">Send via Gmail Web ↗</a>
          <a class="button secondary" href="mailto:${e(site.email)}" data-brief-mailto>Open Email App ↗</a>
          <button class="button secondary" type="button" data-brief-copy>Copy Brief Text</button>
        </div>
      </div>
    </div>

    <p class="form-note">By submitting, you agree I may contact you regarding your project (<a class="inline-link" href="/privacy/">Privacy Policy</a>). Direct email: <a class="inline-link" href="mailto:${e(site.email)}">${e(site.email)}</a> · Typically replies within 1 business day.</p>
  </form>`;
};

export const pricingSectionHtml = (pricing, site) => {
  const currencyToggle = `<div class="currency-toggle" role="group" aria-label="Display pricing currency" data-currency-toggle>
    <button type="button" class="intent-tab is-active" data-currency="both" aria-pressed="true">INR &amp; USD</button>
    <button type="button" class="intent-tab" data-currency="inr" aria-pressed="false">INR (₹)</button>
    <button type="button" class="intent-tab" data-currency="usd" aria-pressed="false">USD ($)</button>
  </div>`;

  const tierCards = pricing.tiers.map(t => `<article class="pricing-card${t.featured ? ' is-featured' : ''}">
    <div class="pricing-card-top">
      <p class="eyebrow"><span class="${t.featured ? 'blue' : ''}">${e(t.badge)}</span> · ${e(t.timeline)}</p>
      <h3>${e(t.name)}</h3>
      <div class="price-row" data-price-row>
        <span class="price-val price-inr" data-price-inr>${e(t.inr)}</span>
        <span class="price-sep" data-price-sep aria-hidden="true"> · </span>
        <span class="price-val price-usd" data-price-usd>${e(t.usd)}</span>
      </div>
      ${t.rangeNote ? `<p class="price-range-note">${e(t.rangeNote)}</p>` : ''}
      <p class="pricing-summary">${e(t.summary)}</p>
    </div>
    <ul class="deliverables-list">${t.includes.map(item => `<li>${e(item)}</li>`).join('')}</ul>
    <p class="pricing-credit">${e(t.creditNote)}</p>
    <a class="button ${t.featured ? 'primary' : 'secondary'}" href="/contact/#project-form" data-pick-tier="${e(t.budgetValue)}">${e(t.ctaLabel)} <span aria-hidden="true">→</span></a>
  </article>`).join('');

  const runningCosts = pricing.runningCostsNote;
  const runningHtml = `<div class="running-costs">
    <div>
      <p class="eyebrow">No hidden markups</p>
      <h3>${e(runningCosts.title)}</h3>
      <p>${e(runningCosts.intro)}</p>
    </div>
    <dl class="running-cost-list">${runningCosts.items.map(r => `<div><dt>${e(r.item)}</dt><dd>${e(r.cost)}</dd></div>`).join('')}</dl>
    <p class="payment-note"><strong>Billing &amp; FX:</strong> ${e(site.paymentNote)}</p>
  </div>`;

  return `<section class="section pricing-section" id="pricing">
    <div class="section-head">
      <div><p class="eyebrow">Transparent pricing</p><h2>${e(pricing.headline)}</h2><p class="lead-sub">${e(pricing.subheadline)}</p></div>
      ${currencyToggle}
    </div>
    <div class="pricing-grid">${tierCards}</div>
    ${runningHtml}
  </section>`;
};

const contactBlock = (site, defaultService = '') => {
  const waUrl = whatsappHref(site);
  return `<div class="contact-block">
    <div class="contact-block-copy">
      <div class="identity-inline">${headshotMarkup(site, 'sm')}<div><p class="eyebrow">${e(site.name)} · ${e(site.role)}</p><h2>Have a requirement or codebase to fix?</h2></div></div>
      <p>Share your goal in 30 seconds. Written scope agreed upfront with full code and cloud account ownership.</p>
    </div>
    <div class="contact-actions">
      ${link(defaultService ? `/contact/?service=${defaultService}#project-form` : '/contact/#project-form', 'Enter Project Details', 'button primary')}
      <div class="social-links">
        ${waUrl ? link(waUrl, 'WhatsApp') : ''}
        ${site.bookingUrl ? link(site.bookingUrl, 'Book 15-min Call') : ''}
        ${link(`mailto:${site.email}`, site.email)}
        ${link(site.github, 'GitHub')}
        ${link(site.linkedin, 'LinkedIn')}
      </div>
    </div>
  </div>`;
};

export function home(site, projects, services, pricing) {
  const bySlug = new Map(projects.map(p => [p.slug, p]));
  const tabs = services.map((s, i) =>
    `<button type="button" class="intent-tab${i === 0 ? ' is-active' : ''}" role="tab" id="tab-${e(s.slug)}" aria-selected="${i === 0 ? 'true' : 'false'}" aria-controls="panel-${e(s.slug)}" data-intent-tab="${e(s.slug)}">${e(s.tabLabel)}</button>`
  ).join('');

  const panels = services.map((s, i) => {
    const proof = bySlug.get(s.proofSlug) || projects[0];
    return `<article class="intent-panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="panel-${e(s.slug)}" aria-labelledby="tab-${e(s.slug)}" data-intent-panel="${e(s.slug)}">
      <div class="intent-copy">
        <p class="eyebrow">${e(s.eyebrow)}</p>
        <h2>${e(s.name)}</h2>
        <p class="intent-summary">${e(s.summary)}</p>
        <p class="deliverables-label">What you get</p>
        <ul class="deliverables-list">${s.deliverables.map(d => `<li>${e(d)}</li>`).join('')}</ul>
        <p class="pillar-range">${e(s.startingRange)} · <a class="inline-link" href="/services/#pricing">Full pricing</a></p>
        <div class="intent-actions">
          <a class="button primary" href="#contact" data-pick-service="${e(s.slug)}">${e(s.ctaLabel)} <span aria-hidden="true">→</span></a>
          ${link(s.verticalHref, s.verticalLabel, 'button secondary')}
          ${s.secondaryHref ? link(s.secondaryHref, s.secondaryLabel) : ''}
        </div>
      </div>
      <div class="intent-proof">
        <a class="proof-frame${proof.portrait ? ' is-portrait' : ''}" href="/projects/${e(proof.slug)}/">
          ${imgResponsive(proof, '(max-width: 900px) calc(100vw - 48px), 500px', { eager: i === 0, decorative: false })}
        </a>
        <div class="proof-meta">
          <div>
            <p class="eyebrow">Shipped proof · ${e(proof.kind)}</p>
            <h3><a href="/projects/${e(proof.slug)}/">${e(proof.name)}</a></h3>
            <p>${e(proof.outcome || proof.summary)}</p>
          </div>
          ${proof.security ? `<p class="proof-security"><strong>Safety checks:</strong> ${e(proof.security)}</p>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  return `<section class="hero hero-compact" id="hero">
    <div class="hero-top">
      <p class="status-pill"><span class="status-dot" aria-hidden="true"></span>${e(site.availability)} · ${e(site.location)}</p>
      <div class="hero-identity">${headshotMarkup(site, 'sm')}<div><p class="eyebrow">${e(site.name)} <span aria-hidden="true">·</span> ${e(site.role)}</p></div></div>
    </div>
    <h1>${e(site.headline)}</h1>
    <p class="hero-description">${e(site.description)}</p>
    <div class="hero-cta-row">
      <a class="button primary" href="#contact">Start a Project <span aria-hidden="true">→</span></a>
      <a class="button secondary" href="/projects/">View Shipped Work (${projects.length}) <span aria-hidden="true">→</span></a>
      <p class="hero-trust"><span aria-hidden="true">✓</span> Built around your requirements <span aria-hidden="true">·</span> Hard risk &amp; privacy guardrails <span aria-hidden="true">·</span> Full Git &amp; cloud ownership</p>
    </div>
    <div class="intent-matcher" id="projects" aria-label="Core solutions">
      <div class="intent-header">
        <p class="eyebrow"><span class="section-number">01</span> What I build &amp; fix</p>
        ${link('/services/#pricing', 'Services & pricing (INR / USD)')}
      </div>
      <div class="intent-tabs" role="tablist" aria-label="Solution pillars">${tabs}</div>
      <div class="intent-stage">${panels}</div>
      <div class="custom-spec-banner">
        <p><strong>Stuck with an unstable AI-built MVP or custom requirement?</strong> I audit and fix broken Cursor/Lovable/Replit apps, or build clean Go/Node/iOS software from your spec.</p>
        <a class="text-link" href="#contact" data-pick-service="custom-web-ios-app">Scope a fix or custom app <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <span id="tools" class="legacy-anchor" aria-hidden="true"></span>
    <span id="guides" class="legacy-anchor" aria-hidden="true"></span>
  </section>

  <section class="section trust-section" id="about">
    <div class="section-head">
      <div><p class="eyebrow"><span class="section-number">02</span> Why production software beats quick prototypes</p><h2>Built for real edge cases, not just happy-path demos.</h2></div>
      ${link('/about/', 'About & stack')}
    </div>
    <div class="trust-grid" id="skills">
      ${site.trustSignals.map((t, i) => `<article class="trust-card"><p class="eyebrow"><span class="blue mono">${e(t.kicker || `0${i + 1}`)}</span></p><h3>${e(t.label)}</h3><p>${e(t.detail)}</p></article>`).join('')}
    </div>
    <div class="pricing-teaser" id="pricing">
      <div>
        <p class="eyebrow">Accessible INR &amp; USD pricing</p>
        <p>${pricing.tiers.map(t => `<strong>${e(t.badge)}:</strong> ${e(t.inr)} (${e(t.usd.replace(/^From\s+/i, ''))})`).join(' · ')}</p>
      </div>
      ${link('/services/#pricing', 'Compare tiers & running costs', 'button secondary')}
    </div>
    ${walkthroughMarkup(site)}
    <span id="testimonials" class="legacy-anchor" aria-hidden="true"></span>
  </section>

  <section class="section quick-contact" id="contact">
    <div class="quick-contact-grid">
      <div class="quick-contact-copy">
        <p class="eyebrow"><span class="section-number">03</span> Start in 30 seconds</p>
        <h2>Tell me what you want built or fixed.</h2>
        <p>Enter your name, email or WhatsApp, and goal first—then optionally share extra context in Step 2 so I can reply with realistic architecture and cost notes.</p>
        <div class="social-links">${link('/broker-api-trading-apps/', 'Broker APIs')}${link('/chrome-extensions/', 'Extensions')}${link('/fast-seo-websites/', 'Websites')}${link('/travel-cms-automation/', 'Travel CMS')}${link('/guides/', 'Guides')}${link('/contact/', 'Full contact')}</div>
      </div>
      <div class="contact-card">${briefFormHtml(site, pricing, true)}</div>
    </div>
  </section>`;
}

export function servicesHubPage(verticals, projects, site, pricing) {
  const bySlug = new Map(projects.map(p => [p.slug, p]));
  const customApps = ['expenseflow', 'ios-safe-share'].map(slug => bySlug.get(slug)).filter(Boolean);
  return `${pageIntro('Solutions & Pricing', '4 core verticals, code rescue & custom apps.', 'Choose a vertical below for architecture details, or review transparent INR/USD ranges and estimated third-party running costs.')}
  <section class="service-grid" aria-label="Core vertical solutions">${verticals.map(v => {
    const proof = bySlug.get(v.proofSlugs[0]);
    return `<article class="service-card">
      <p class="eyebrow">${e(v.eyebrow)}</p>
      <h2><a href="/${e(v.slug)}/">${e(v.title)}</a></h2>
      <p>${e(v.summary)}</p>
      <ul class="deliverables-list">${v.deliverables.map(d => `<li>${e(d)}</li>`).join('')}</ul>
      <div class="service-card-foot">
        ${link(`/${v.slug}/`, `Explore ${v.navLabel}`)}
        ${proof ? link(`/projects/${proof.slug}/`, `Proof: ${proof.name}`) : ''}
      </div>
    </article>`;
  }).join('')}</section>
  <section class="section" id="custom-apps">
    ${sectionHead('', 'Custom Web, iOS & Code Rescue', 'Fixing existing MVPs or building custom tools', '/projects/', 'All 10 projects')}
    <p class="lead-sub">Need a custom Go/Node web tool, native Swift iOS app, or help diagnosing and fixing an unstable AI-built prototype? Start with a fixed Diagnostic Sprint and keep 100% ownership of your repository.</p>
    <div class="project-grid">${customApps.map(p => projectCard(p)).join('')}</div>
  </section>
  ${pricingSectionHtml(pricing, site)}
  <section class="section">${contactBlock(site)}</section>`;
}

export function verticalPage(v, allVerticals, projects, site, pricing) {
  const related = projects.filter(p => v.proofSlugs.includes(p.slug));
  const others = allVerticals.filter(x => x.slug !== v.slug);
  const waUrl = whatsappHref(site, `Hi Yogesh, I am exploring ${v.title} and want to discuss my requirements.`);

  return `<div class="breadcrumb"><a href="/services/">Solutions</a><span aria-hidden="true">/</span><span>${e(v.navLabel)}</span></div>
  <header class="case-intro">
    <p class="eyebrow">${e(v.eyebrow)}</p>
    <h1>${e(v.title)}</h1>
    <p class="lead">${e(v.summary)}</p>
    <p class="vertical-disclaimer"><strong>Scope note:</strong> ${e(v.disclaimer)}</p>
    <div class="hero-actions">
      ${link(`/contact/?service=${v.slug}#project-form`, `Scope Your ${v.navLabel} Build`, 'button primary')}
      ${waUrl ? `<a class="button secondary" href="${e(waUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : ''}
      ${site.bookingUrl ? link(site.bookingUrl, 'Book 15-min Call', 'button secondary') : link('#proof', 'Inspect Proof', 'button secondary')}
    </div>
  </header>

  <section class="section">
    ${sectionHead('', 'Architecture & Reliability', 'How it is built to run safely.')}
    <div class="trust-grid">${v.architecture.map((a, idx) => `<article class="trust-card"><p class="eyebrow"><span class="blue mono">0${idx + 1}</span></p><h3>${e(a.title)}</h3><p>${e(a.detail)}</p></article>`).join('')}</div>
  </section>

  <section class="service-columns">
    <article class="service-box"><h2>What you get</h2><ul class="deliverables-list">${v.deliverables.map(d => `<li>${e(d)}</li>`).join('')}</ul></article>
    <article class="service-box"><h2>Built for</h2><p>${e(v.whoFor)}</p></article>
    <article class="service-box"><h2>Starting investment</h2><p>${pricing.tiers.map(t => `<strong>${e(t.badge)}:</strong> ${e(t.inr)} (${e(t.usd.replace(/^From\s+/i, ''))})`).join('<br>')}</p>${link('/services/#pricing', 'Compare tiers & running costs')}</article>
  </section>

  ${related.length ? `<section class="section" id="proof">${sectionHead('', 'Shipped proof', 'Real builds & verifiable code.', '/projects/', 'All 10 projects')}<div class="project-grid">${related.map((p, idx) => projectCard(p, idx === 0)).join('')}</div></section>` : ''}

  <section class="section" id="faq">
    ${sectionHead('', 'Common Questions', 'Ownership, scope & boundaries.')}
    <div class="faq-list">${v.faqs.map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${e(f.q)}</summary><p>${e(f.a)}</p></details>`).join('')}</div>
  </section>

  <section class="section" id="vertical-inquiry">
    <div class="quick-contact-grid">
      <div class="quick-contact-copy">
        <p class="eyebrow">Start your ${e(v.navLabel)} project</p>
        <h2>Enter your details in 30 seconds.</h2>
        <p>Submit Step 1 to connect directly, then optionally share your API, URL, or timeline in Step 2.</p>
      </div>
      <div class="contact-card">${briefFormHtml(site, pricing, true, v.slug)}</div>
    </div>
  </section>

  <section class="section">${sectionHead('', 'Other Verticals', 'Explore related capabilities.', '/services/', 'All solutions')}<div class="archive-list">${others.map(o => `<article><p class="eyebrow">${e(o.eyebrow)}</p><h3>${link(`/${o.slug}/`, o.title)}</h3><p>${e(o.summary)}</p></article>`).join('')}</div></section>`;
}

export function projectsPage(projects, archive) {
  const categories = [
    ['all', 'All'],
    ['automation', 'Extensions & Automation'],
    ['travel', 'Travel & CMS'],
    ['trading', 'Trading & Broker APIs'],
    ['ai-finance', 'Web Apps & AI'],
    ['web', 'Web & Static Sites'],
    ['ios', 'iOS Apps']
  ];
  return `${pageIntro('Work', 'Shipped products, extensions, CMS & apps.', 'Every case study documents real screens, architecture decisions, safety checks, and honest scope limitations.')}
  <div class="filter-bar" role="group" aria-label="Filter projects by category" data-project-filters>
    ${categories.map(([id, label], i) => `<button type="button" class="intent-tab${i === 0 ? ' is-active' : ''}" data-filter="${e(id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${e(label)}</button>`).join('')}
  </div>
  <section aria-label="All portfolio projects" class="project-grid" data-project-grid>
    ${projects.map((p, idx) => projectCard(p, idx < 2)).join('')}
  </section>
  <p class="related-note">Looking for technical deep-dives? ${link('/guides/', 'Explore practical guides')} or ${link('/tools/', 'browse open-source tools')}.</p>
  <section class="section">${sectionHead('', 'Earlier work', 'Previous builds & experiments')}<div class="archive-list">${archive.map(p => `<article><p class="eyebrow">${e(p.kind)}</p><h3>${link(p.href, p.name)}</h3><p>${e(p.summary)}</p></article>`).join('')}</div></section>`;
}

export function projectPage(p, projects, site) {
  const categoryToVertical = {
    automation: ['chrome-extensions', 'Chrome Extensions & Automation'],
    travel: ['travel-cms-automation', 'Travel & Operations CMS'],
    trading: ['broker-api-trading-apps', 'Broker API Trading Apps'],
    'ai-finance': ['custom-web-ios-app', 'Custom Web, iOS & Code Rescue'],
    web: ['fast-seo-websites', 'Fast SEO & Business Websites'],
    ios: ['custom-web-ios-app', 'Custom Web, iOS & Code Rescue']
  };
  const [svcSlug, svcLabel] = categoryToVertical[p.category] || ['fast-seo-websites', 'Fast SEO & Business Websites'];
  const verticalHref = svcSlug === 'custom-web-ios-app' ? '/services/#custom-apps' : `/${svcSlug}/`;
  const secondaryIsPortrait = p.secondaryImageWidth && p.secondaryImageHeight && p.secondaryImageHeight > p.secondaryImageWidth;
  return `<div class="breadcrumb"><a href="/projects/">Projects</a><span aria-hidden="true">/</span><span>${e(p.name)}</span></div>
  <header class="case-intro">
    <p class="eyebrow">${e(p.eyebrow)}</p>
    <h1>${e(p.name)}</h1>
    <p class="lead">${e(p.summary)}</p>
    ${tags(p.stack)}
    <div class="hero-actions">
      ${link(`/contact/?service=${svcSlug}#project-form`, 'Build something similar', 'button primary')}
      ${p.live ? link(p.live, p.liveLabel || (p.slug === 'usb-rescue' ? 'Open USB Rescue' : 'Visit live project'), 'button secondary') : ''}
      ${p.repo ? link(p.repo, 'View source', 'button secondary') : ''}
    </div>
  </header>
  <figure class="case-image${p.portrait ? ' is-portrait' : ''}">
    <div class="case-image-frame">${imgResponsive(p, '(max-width: 1200px) calc(100vw - 40px), 1160px', { eager: true, decorative: false })}</div>
    <figcaption>${e(p.imageNote)}</figcaption>
  </figure>
  <div class="case-layout">
    <aside class="case-sidebar">
      <p class="eyebrow">Inside the project</p>
      <nav aria-label="Case study sections">${[['problem', 'The problem'], ['approach', 'The approach'], ['decisions', 'Technical decisions'], ...(p.security ? [['security', 'Safety & privacy']] : []), ['results', 'What it demonstrates'], ['lessons', 'Scope & lessons']].map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
      <dl>
        <dt>Project type</dt><dd>${e(p.kind)}</dd>
        <dt>Solution area</dt><dd><a href="${e(verticalHref)}">${e(svcLabel)} →</a></dd>
        ${p.guideSlug ? `<dt>Technical guide</dt><dd><a href="/guides/${e(p.guideSlug)}/">Read architecture guide →</a></dd>` : ''}
      </dl>
    </aside>
    <article class="prose">
      <section id="problem"><h2>The problem</h2><p>${e(p.problem)}</p></section>
      <section id="approach"><h2>The approach</h2><p>${e(p.approach)}</p></section>
      <section id="decisions"><h2>Technical decisions</h2>${p.decisions.map((d, i) => `<h3><span class="blue mono">0${i + 1} /</span> ${e(d.title)}</h3><p>${e(d.text)}</p>`).join('')}</section>
      ${p.security ? `<section id="security" class="security-callout"><h2>Safety, privacy &amp; verification</h2><p>${e(p.security)}</p></section>` : ''}
      ${p.secondaryImage ? `<figure class="case-secondary${secondaryIsPortrait ? ' is-portrait' : ''}"><div class="case-secondary-frame"><img src="${e(p.secondaryImage)}" alt="${e(p.secondaryImageAlt)}" width="${p.secondaryImageWidth}" height="${p.secondaryImageHeight}" loading="lazy" decoding="async"></div><figcaption>${e(p.secondaryImageNote)}</figcaption></figure>` : ''}
      <section id="results"><h2>What it demonstrates</h2><ul>${p.results.map(t => `<li>${e(t)}</li>`).join('')}</ul></section>
      <section id="lessons"><h2>Scope &amp; engineering lessons</h2><p>${e(p.limitations)}</p><blockquote>${e(p.lesson)}</blockquote></section>
      ${p.evidence.length ? `<section><h2>Explore the evidence</h2><ul>${p.evidence.map(x => `<li>${link(x.url, x.label)}</li>`).join('')}</ul></section>` : ''}
    </article>
  </div>
  <section class="section">${contactBlock(site, svcSlug)}</section>
  <section class="section">${sectionHead('', 'Keep exploring', 'More from the portfolio.', '/projects/', 'All projects')}<div class="project-grid">${projects.filter(x => x.slug !== p.slug).slice(0, 2).map(x => projectCard(x)).join('')}</div></section>`;
}

export function guidesPage(guides) {
  return `${pageIntro('Guides', 'Practical engineering & automation guides.', 'Architecture patterns, Chrome extension privacy, optional-AI validation, travel operations CRM design, and safe troubleshooting.')}
  <div class="editorial-note"><span class="mono">READ → UNDERSTAND → BUILD</span><p>Practical blueprints drawn directly from shipped projects.</p></div>
  <section class="guide-list" aria-label="Published guides">${guides.map(guideCard).join('')}</section>`;
}

export function guidePage(g, all) {
  const related = all.filter(x => g.related.includes(x.slug));
  return `<div class="breadcrumb"><a href="/guides/">Guides</a><span aria-hidden="true">/</span><span>${e(g.category)}</span></div>
  <header class="guide-intro">
    <p class="eyebrow">${e(g.category)} / ${g.minutes} min read</p>
    <h1>${e(g.title)}</h1>
    <p class="lead">${e(g.description)}</p>
    <dl class="guide-metadata"><div><dt>Platform</dt><dd>${e(g.platform)}</dd></div><div><dt>Difficulty</dt><dd>${e(g.difficulty)}</dd></div><div><dt>Scope / Risk</dt><dd>${e(g.risk)}</dd></div><div><dt>Updated</dt><dd><time datetime="${g.updated}">${dateLabel(g.updated)}</time></dd></div>${g.lastTested ? `<div><dt>Last tested</dt><dd>${dateLabel(g.lastTested)}</dd></div>` : ''}</dl>
    ${g.action ? link(g.action.href, g.action.label, 'button primary') : ''}
  </header>
  <div class="case-layout guide-layout">
    <aside class="case-sidebar"><details open><summary>On this page</summary><nav aria-label="Table of contents">${g.toc.map(t => `<a${t.depth === 3 ? ' class="toc-level-3"' : ''} href="#${e(t.id)}">${e(t.text)}</a>`).join('')}</nav></details></aside>
    <article class="prose">${g.html}<p class="source-note">Published <time datetime="${g.published}">${dateLabel(g.published)}</time> · ${e(g.tags.join(' / '))}</p></article>
  </div>
  ${related.length ? `<section class="section"><h2>Related guides</h2><div class="guide-list">${related.map(guideCard).join('')}</div></section>` : ''}`;
}

export function aboutPage(site) {
  return `<header class="page-intro about-intro">
    <div class="about-header-row">
      ${headshotMarkup(site, 'lg')}
      <div>
        <p class="eyebrow">About</p>
        <h1>Independent software engineering built for production reliability.</h1>
        <p class="lead">I’m ${e(site.name)}—an independent engineer helping founders, traders, and businesses build reliable custom software or harden existing codebases.</p>
      </div>
    </div>
  </header>
  <div class="profile-layout">
    <article class="prose">
      <h2>End-to-end delivery, from clean UI to broker &amp; data APIs.</h2>
      <p>My shipped work covers local-first Chrome extensions (<a href="/projects/inboxfoundry/">InboxFoundry</a>), travel operations systems and SEO sites (<a href="/projects/travelmore-trips/">TravelMore Trips CMS</a> &amp; <a href="/projects/travelwithyk/">TravelWithYK</a>), broker API trading workstations (<a href="/projects/shoonya-analyst/">Shoonya Analyst</a>, Upstox OAuth &amp; <a href="/projects/nse-research/">NSE Research</a>), deterministic finance apps (<a href="/projects/expenseflow/">ExpenseFlow</a>), price-history platforms (<a href="/projects/applianceadda/">ApplianceAdda</a>), static business sites (<a href="/projects/wealthaxis-template/">WealthAxis</a>), and offline iOS apps (<a href="/projects/ios-safe-share/">SafeShare</a>).</p>
      <h2>Practical engineering, zero hype</h2>
      <p>Every engagement focuses on clear failure modes and straightforward maintenance: server-side input checks, explicit Paper-vs-Live separation on trading tools, local execution where privacy matters, and automated tests before handover.</p>
      <p>I do not offer investment advice, guarantee business outcomes, or lock you into proprietary hosting—every project runs under your own cloud accounts with complete Git ownership.</p>
      <h2>Working globally from India</h2>
      <p>Based in IST (UTC+5:30), I maintain 4–5 hours of daily live overlap with UK, European, and APAC teams and overnight progress for US clients.</p>
      <div class="about-links">${link('/services/#pricing', 'Services & pricing')}${link('/projects/', 'Browse all projects')}${site.resume ? link(site.resume, 'Résumé') : ''}</div>
    </article>
    <aside class="profile-expertise" id="skills" aria-labelledby="expertise-title"><h2 id="expertise-title">Core technical stack</h2>${expertise(site)}</aside>
  </div>
  <section class="section">${contactBlock(site)}</section>`;
}

export function contactPage(site, pricing) {
  const waUrl = whatsappHref(site);
  return `${pageIntro('Contact', 'Tell me what you want built or fixed.', 'Enter your details in 30 seconds below, or email directly. Written scope and estimated third-party costs are agreed upfront.')}
  <div class="contact-layout" id="project-form">
    <section class="contact-panel" aria-labelledby="brief-title">
      <p class="eyebrow" id="brief-title">Project inquiry · 2-step form</p>
      <h2>Send your project details</h2>
      ${briefFormHtml(site, pricing, false)}
    </section>
    <aside class="contact-aside">
      <div class="contact-panel">
        <div class="identity-inline">${headshotMarkup(site, 'md')}<div><p class="eyebrow">Direct contact</p><h3>${e(site.name)}</h3></div></div>
        <a class="contact-email" href="mailto:${e(site.email)}">${e(site.email)} <span aria-hidden="true">↗</span></a>
        <div class="hero-actions">
          <button class="button secondary" type="button" data-copy-email="${e(site.email)}" hidden>Copy email address</button>
          ${waUrl ? `<a class="button primary" href="${e(waUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : ''}
          ${site.bookingUrl ? link(site.bookingUrl, 'Book 15-min Call', 'button secondary') : `<a class="button secondary" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}" target="_blank" rel="noopener noreferrer">Open in Gmail ↗</a>`}
        </div>
        <p class="aside-meta"><strong>Timezone &amp; overlap:</strong> IST (UTC+5:30) — 4–5h live overlap with UK/EU/APAC &amp; overnight execution for US teams.</p>
        <p class="aside-meta"><strong>Starting tiers:</strong> ${pricing.tiers.map(t => `${e(t.badge)} (${e(t.inr)} / ${e(t.usd.replace(/^From\s+/i, ''))})`).join(' · ')}.</p>
        <p class="aside-meta"><strong>Payments:</strong> ${e(site.paymentNote)}</p>
        <div class="contact-network">${link(site.linkedin, 'Connect on LinkedIn')}${link(site.github, 'Explore GitHub')}</div>
      </div>
    </aside>
  </div>`;
}

export function privacyPage(site) {
  return `${pageIntro('Privacy', 'Privacy & Data Handling Policy', 'Clear explanation of what information is collected when you visit this website or submit a project inquiry.')}
  <article class="prose">
    <section>
      <h2>1. Information collected in the project inquiry form</h2>
      <p>When you submit the inquiry form on this website, we collect only the details you choose to provide: your name, email address or WhatsApp number, project category, and optional Step 2 scope notes. To understand which service page led to an inquiry, the form may also record the landing page URL, conversion page URL, referrer, and campaign parameters (such as UTM tags or <code>gclid</code>) from your browser session.</p>
    </section>
    <section>
      <h2>2. How your information is used</h2>
      <p>Your inquiry details are used strictly to review your technical requirements, reply to your request, and communicate about a potential engineering engagement. Your contact information is never sold, rented, or shared with third-party data brokers or marketing lists.</p>
    </section>
    <section>
      <h2>3. Infrastructure &amp; service processors</h2>
      <ul>
        <li><strong>Hosting &amp; form storage:</strong> Cloudflare Pages, Cloudflare Workers/Functions, and Cloudflare D1 database (when configured on the live domain).</li>
        <li><strong>Spam protection:</strong> Cloudflare Turnstile (when enabled) to verify genuine human submissions without intrusive puzzles.</li>
        <li><strong>Email delivery:</strong> Resend (for inquiry notifications and confirmations) and Zoho Mail / Gmail.</li>
        <li><strong>Optional analytics:</strong> When Microsoft Clarity is enabled, aggregate interaction insights are skipped automatically if your browser sends a Do-Not-Track (<code>DNT</code>) or Global Privacy Control (<code>GPC</code>) signal.</li>
      </ul>
    </section>
    <section>
      <h2>4. Data retention &amp; deletion requests</h2>
      <p>Inquiry records are kept only as long as necessary to evaluate or manage an active project conversation. You can request access to or deletion of your inquiry details at any time by emailing <a href="mailto:${e(site.email)}">${e(site.email)}</a>.</p>
    </section>
  </article>`;
}

export function layout({
  site,
  path,
  title,
  description,
  body,
  kind = 'website',
  image = '/images/social-preview.png',
  imageWidth = 1200,
  imageHeight = 630,
  imageAlt,
  guide,
  vertical,
  project,
  verticalsList,
  projectsList,
  buildDate,
  breadcrumbs,
  noTitleSuffix = false,
  noindex = false,
  nofollow = false,
  omitCanonical = false,
  showStickyCta = false,
  stickyService = '',
  hasForm = false
}) {
  const nav = [['/services/', 'Solutions'], ['/projects/', 'Work'], ['/about/', 'About'], ['/contact/', 'Contact']];
  const absolute = src => new URL(src, site.url + '/').href;
  const fullTitle = noTitleSuffix ? title : `${title} | ${site.name}`;
  const personId = site.url + '/#person';
  const orgId = site.url + '/#service';
  const ogAlt = imageAlt || guide?.imageAlt || project?.imageAlt || `${site.name} — ${site.role}`;
  const effectiveNoindex = Boolean(noindex || site.noindex);
  const robotsContent = effectiveNoindex
    ? (nofollow ? 'noindex, nofollow' : 'noindex, follow')
    : 'index, follow, max-image-preview:large';
  const isCommercialRoute = path === '/' || path === '/services/' || path === '/contact/' || Boolean(vertical);

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    alternateName: site.alternateName,
    url: site.url + '/',
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    description: site.description,
    knowsLanguage: ['en', 'hi'],
    knowsAbout: ['Broker API Trading Applications (Shoonya, Upstox)', 'Static-IP Server Architecture', 'Chrome Extensions (Manifest V3)', 'Astro & Next.js Websites', 'Operations & Travel CMS', 'Go / Node Web Applications', 'Native iOS Swift Apps'],
    sameAs: [site.github, site.linkedin, 'https://applianceadda.in/', 'https://travelwithyk.com/']
  };
  if (site.headshot?.src) personNode.image = absolute(site.headshot.src);

  const graph = [
    personNode,
    {
      '@type': 'WebSite',
      url: site.url + '/',
      name: site.name,
      description: site.description,
      inLanguage: 'en',
      publisher: { '@id': personId }
    }
  ];

  if (isCommercialRoute) {
    const professionalService = {
      '@type': 'ProfessionalService',
      '@id': orgId,
      name: `${site.name} — Software & Automation Engineering`,
      url: site.url + '/',
      image: absolute('/images/social-preview.png'),
      email: site.email,
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      availableLanguage: ['English', 'Hindi'],
      areaServed: ['United States', 'United Kingdom', 'Canada', 'European Union', 'Australia', 'Singapore', 'United Arab Emirates', 'India', 'Worldwide'],
      provider: { '@id': personId }
    };
    if (verticalsList?.length) {
      professionalService.hasOfferCatalog = {
        '@type': 'OfferCatalog',
        name: 'Software, Broker API, Extension & Web Engineering',
        itemListElement: verticalsList.map(v => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: v.title,
            url: absolute(`/${v.slug}/`)
          }
        }))
      };
    }
    graph.push(professionalService);
  }

  if (path === '/about/') {
    graph.push({
      '@type': 'ProfilePage',
      url: absolute(path),
      dateCreated: '2026-10-12',
      dateModified: buildDate,
      mainEntity: { '@id': personId }
    });
  }
  if (path === '/services/' && verticalsList?.length) {
    graph.push({
      '@type': 'CollectionPage',
      name: title,
      description,
      url: absolute(path),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: verticalsList.map((v, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: v.title,
          url: absolute(`/${v.slug}/`)
        }))
      }
    });
  }
  if (path === '/projects/' && projectsList?.length) {
    graph.push({
      '@type': 'CollectionPage',
      name: title,
      description,
      url: absolute(path),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projectsList.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.name,
          url: absolute(`/projects/${p.slug}/`)
        }))
      }
    });
  }
  if (guide) {
    graph.push({
      '@type': 'TechArticle',
      headline: guide.title,
      description: guide.description,
      datePublished: guide.published,
      dateModified: guide.updated,
      author: { '@id': personId },
      publisher: { '@id': personId },
      proficiencyLevel: guide.difficulty,
      keywords: guide.tags.join(', '),
      wordCount: guide.words,
      inLanguage: 'en',
      image: absolute(image),
      mainEntityOfPage: absolute(path)
    });
  }
  if (vertical) {
    graph.push({
      '@type': 'Service',
      name: vertical.title,
      serviceType: vertical.navLabel,
      description: vertical.seoDescription,
      provider: { '@id': personId },
      url: absolute(path),
      areaServed: 'Worldwide'
    });
  }
  if (project) {
    const isFreePublicApp = Boolean(project.repo || project.slug === 'usb-rescue');
    if (isFreePublicApp) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: project.name,
        description: project.seoDescription || project.summary,
        applicationCategory: project.schemaCategory || 'UtilitiesApplication',
        operatingSystem: project.os || 'Web',
        author: { '@id': personId },
        url: project.live ? absolute(project.live) : project.repo || absolute(path),
        screenshot: absolute(project.ogImage || project.image),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      });
    } else {
      graph.push({
        '@type': 'CreativeWork',
        name: project.name,
        description: project.seoDescription || project.summary,
        author: { '@id': personId },
        url: absolute(path),
        image: absolute(project.ogImage || project.image)
      });
    }
  }
  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map(([name, href], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: absolute(href)
      }))
    });
  }

  const schema = { '@context': 'https://schema.org', '@graph': graph };
  const verificationMeta = site.googleVerification ? `<meta name="google-site-verification" content="${e(site.googleVerification)}">` : '';
  const canonicalUrl = absolute(path);
  const canonicalTag = omitCanonical || effectiveNoindex ? '' : `<link rel="canonical" href="${e(canonicalUrl)}">`;
  const ogUrlTag = omitCanonical || effectiveNoindex ? '' : `<meta property="og:url" content="${e(canonicalUrl)}">`;
  const schemaTag = omitCanonical ? '' : `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;
  const turnstileScript = hasForm && site.turnstileSiteKey ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>' : '';
  const clarityAttr = site.clarityId ? ` data-clarity-id="${e(site.clarityId)}"` : '';
  const waSticky = whatsappHref(site);
  const stickyBar = showStickyCta ? `<aside class="sticky-cta" data-sticky-cta hidden aria-label="Quick project action"><div class="container sticky-cta-inner"><p><strong>Have a similar requirement?</strong><span>30-second brief · Transparent INR &amp; USD scope</span></p><div class="sticky-cta-actions"><a class="button primary" href="${stickyService ? `/contact/?service=${e(stickyService)}#project-form` : '/contact/#project-form'}">Enter Project Details →</a>${waSticky ? `<a class="button secondary" href="${e(waSticky)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : ''}<button type="button" class="sticky-close" data-sticky-close aria-label="Dismiss quick action bar">×</button></div></div></aside>` : '';

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#0B0F14"><title>${e(fullTitle)}</title><meta name="description" content="${e(description)}"><meta name="robots" content="${robotsContent}">${verificationMeta}${canonicalTag}<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><link rel="stylesheet" href="/assets/style.css"><meta property="og:locale" content="en_US"><meta property="og:type" content="${kind}"><meta property="og:title" content="${e(fullTitle)}"><meta property="og:description" content="${e(description)}">${ogUrlTag}<meta property="og:site_name" content="${e(site.name)}"><meta property="og:image" content="${e(absolute(image))}"><meta property="og:image:width" content="${imageWidth}"><meta property="og:image:height" content="${imageHeight}"><meta property="og:image:alt" content="${e(ogAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(fullTitle)}"><meta name="twitter:description" content="${e(description)}"><meta name="twitter:image" content="${e(absolute(image))}"><meta name="twitter:image:alt" content="${e(ogAlt)}"><script src="/assets/theme.js"></script>${turnstileScript}<script src="/assets/site.js" defer></script>${schemaTag}</head>
<body${clarityAttr}><a class="skip-link" href="#main">Skip to content</a><header class="site-header" id="navbar"><nav class="nav-inner container" aria-label="Primary"><a class="wordmark" href="/" aria-label="${e(site.name)} home">yogesh<span class="blue">.</span></a><div class="nav-actions"><button class="theme-toggle" type="button" data-theme-toggle hidden aria-label="Color theme: dark. Activate to use system theme." title="Color theme: dark"><span aria-hidden="true">◐</span></button><button class="nav-toggle" type="button" data-nav-toggle hidden aria-expanded="false" aria-controls="nav-links">Menu <span aria-hidden="true">☰</span></button></div><ul class="nav-links" id="nav-links">${nav.map(([href, label]) => `<li><a href="${href}"${href === '/contact/' ? ' class="nav-contact"' : ''}${path.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav></header><main class="container${path === '/' ? '' : ' inner-page'}" id="main" tabindex="-1">${body}</main>${stickyBar}<footer class="site-footer"><div class="container footer-inner"><p class="footer-name">${e(site.name)}<span class="copyright">© ${new Date().getUTCFullYear()} · ${e(site.regions || site.location)}</span></p><nav class="footer-links" aria-label="Footer"><a href="/broker-api-trading-apps/">Broker APIs</a><a href="/chrome-extensions/">Extensions</a><a href="/fast-seo-websites/">SEO Web</a><a href="/travel-cms-automation/">Travel CMS</a><a href="/projects/">Work</a><a href="/guides/">Guides</a><a href="/tools/">Open Source</a><a href="/privacy/">Privacy</a><a href="mailto:${e(site.email)}">Email</a><a href="${e(site.github)}" rel="noopener noreferrer">GitHub</a><a href="${e(site.linkedin)}" rel="noopener noreferrer">LinkedIn</a></nav></div></footer><span class="sr-only" id="copy-status" role="status" aria-live="polite"></span></body></html>`;
}
