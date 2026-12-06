import { escape as e, safeUrl, dateLabel } from './content.mjs';

const isExternal = href => /^https?:/i.test(href) || /^mailto:/i.test(href);
const link = (href, label, cls = 'text-link') => {
  const ext = isExternal(href);
  const arrow = `<span aria-hidden="true">${ext ? '↗' : '→'}</span>`;
  return `<a class="${cls}" href="${e(safeUrl(href))}"${/^https?:/i.test(href) ? ' rel="noopener noreferrer"' : ''}>${e(label)} ${arrow}</a>`;
};
const tags = items =>
  `<ul class="tags" aria-label="Technologies">${items.map(item => `<li>${e(item)}</li>`).join('')}</ul>`;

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

const serviceOptions = services =>
  services.map(s => `<option value="${e(s.slug)}">${e(s.name)}</option>`).join('') + '<option value="other">Something else / Custom scope</option>';

const briefFormHtml = (site, services, compact = false) => `<form class="brief-form${compact ? ' is-compact' : ''}" data-brief-form data-email="${e(site.email)}"${site.web3formsKey ? ` data-web3forms="${e(site.web3formsKey)}"` : ''} action="mailto:${e(site.email)}" method="get">
  <div class="form-grid">
    <label class="field"><span>Your name</span><input type="text" name="name" autocomplete="name" placeholder="Alex Rivera" required></label>
    <label class="field"><span>Your email</span><input type="email" name="email" autocomplete="email" placeholder="alex@company.com" required></label>
    <label class="field${compact ? ' field-full' : ''}"><span>What do you want to build?</span><select name="service" data-brief-service>${serviceOptions(services)}</select></label>
    ${compact ? '' : '<label class="field"><span>Timeline / budget (optional)</span><select name="budget"><option value="">Flexible / Exploring</option><option value="Under $1,500">Under $1,500 (focused script/site)</option><option value="$1,500 – $4,000">$1,500 – $4,000 (MVP / extension / CRM)</option><option value="$4,000 – $10,000">$4,000 – $10,000 (full platform / CMS)</option><option value="$10,000+">$10,000+ / Ongoing engineering</option></select></label>'}
    <label class="field field-full"><span>Your idea, API, or requirements</span><textarea name="message" rows="${compact ? 2 : 4}" placeholder="Example: Chrome extension to export records, custom travel CMS, Shoonya/Upstox broker API app, or iOS utility..." required></textarea></label>
  </div>
  ${site.web3formsKey ? '<input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off">' : ''}
  <div class="form-actions">
    <button class="button primary" type="submit">${site.web3formsKey ? 'Send Project Brief' : 'Generate &amp; Send Brief'} <span aria-hidden="true">→</span></button>
    ${compact ? `<button class="button secondary" type="button" data-copy-email="${e(site.email)}" hidden>Copy ${e(site.email)}</button>` : ''}
    ${site.bookingUrl ? link(site.bookingUrl, 'Book 15-min call', 'button secondary') : ''}
  </div>
  <div class="brief-result" data-brief-result hidden role="region" aria-live="polite">
    <p class="brief-status" data-brief-status></p>
    <pre class="brief-preview" data-brief-preview></pre>
    <div class="brief-send-options">
      <a class="button primary" href="mailto:${e(site.email)}" data-brief-gmail target="_blank" rel="noopener noreferrer">Send via Gmail Web ↗</a>
      <a class="button secondary" href="mailto:${e(site.email)}" data-brief-mailto>Open Email App ↗</a>
      <button class="button secondary" type="button" data-brief-copy>Copy Brief Text</button>
    </div>
  </div>
  <p class="form-note">Direct email: <a class="inline-link" href="mailto:${e(site.email)}">${e(site.email)}</a> · Replies within 24h · Full code &amp; IP ownership.</p>
</form>`;

const contactBlock = site => `<div class="contact-block">
  <div>
    <p class="eyebrow">Ready to ship</p>
    <h2>Have a project in mind?</h2>
    <p>Send a short brief or email directly. Working remotely with US, UK, EU, APAC &amp; Indian teams.</p>
  </div>
  <div class="contact-actions">
    ${link('/contact/#project-form', 'Start a Project', 'button primary')}
    <div class="social-links">${link(`mailto:${site.email}`, site.email)}${link(site.github, 'GitHub')}${link(site.linkedin, 'LinkedIn')}</div>
  </div>
</div>`;

export function home(site, projects, services) {
  const bySlug = new Map(projects.map(p => [p.slug, p]));
  const tabs = services.map((s, i) =>
    `<button type="button" class="intent-tab${i === 0 ? ' is-active' : ''}" role="tab" id="tab-${e(s.slug)}" aria-selected="${i === 0 ? 'true' : 'false'}" aria-controls="panel-${e(s.slug)}" data-intent-tab="${e(s.slug)}">${e(s.tabLabel)}</button>`
  ).join('');

  const panels = services.map((s, i) => {
    const proof = bySlug.get(s.proofSlug) || projects[0];
    return `<article class="intent-panel" role="tabpanel" id="panel-${e(s.slug)}" aria-labelledby="tab-${e(s.slug)}" data-intent-panel="${e(s.slug)}"${i === 0 ? '' : ' hidden'}>
      <div class="intent-copy">
        <p class="eyebrow">${e(s.eyebrow)}</p>
        <h2>${e(s.name)}</h2>
        <p class="intent-summary">${e(s.summary)}</p>
        <p class="deliverables-label">What you get</p>
        <ul class="deliverables-list">${s.deliverables.map(d => `<li>${e(d)}</li>`).join('')}</ul>
        <div class="intent-actions">
          <a class="button primary" href="#contact" data-pick-service="${e(s.slug)}">Build something like this <span aria-hidden="true">→</span></a>
          ${link(`/services/${s.slug}/`, 'Service details & FAQ')}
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
          ${proof.security ? `<p class="proof-security"><strong>Safety &amp; security:</strong> ${e(proof.security)}</p>` : ''}
          <div class="proof-links">
            ${link(`/projects/${proof.slug}/`, 'Case study')}
            ${proof.live ? link(proof.live, proof.liveLabel || 'Live demo') : proof.repo ? link(proof.repo, 'GitHub') : ''}
          </div>
        </div>
      </div>
    </article>`;
  }).join('');

  return `<section class="hero hero-compact" id="hero">
    <div class="hero-top">
      <p class="status-pill"><span class="status-dot" aria-hidden="true"></span>${e(site.availability)} · ${e(site.location)}</p>
      <p class="eyebrow">${e(site.name)} <span aria-hidden="true">·</span> ${e(site.role)}</p>
    </div>
    <h1>${e(site.headline)}</h1>
    <p class="hero-description">${e(site.description)}</p>
    <div class="hero-cta-row">
      <a class="button primary" href="#contact">Start a Project <span aria-hidden="true">→</span></a>
      <a class="button secondary" href="/projects/">Browse All ${projects.length} Case Studies <span aria-hidden="true">→</span></a>
      <p class="hero-trust"><span aria-hidden="true">✓</span> Built fast with AI under full human engineering supervision <span aria-hidden="true">·</span> Security checked on every app</p>
    </div>
    <div class="intent-matcher" id="projects" aria-label="Interactive solution matcher">
      <div class="intent-header">
        <p class="eyebrow"><span class="section-number">01</span> Capabilities — select a service to inspect real shipped work</p>
        ${link('/services/', 'All 7 solutions')}
      </div>
      <div class="intent-tabs" role="tablist" aria-label="Project categories">${tabs}</div>
      <div class="intent-stage">${panels}</div>
    </div>
    <span id="tools" class="legacy-anchor" aria-hidden="true"></span>
    <span id="guides" class="legacy-anchor" aria-hidden="true"></span>
  </section>

  <section class="section trust-section" id="about">
    <div class="section-head">
      <div><p class="eyebrow"><span class="section-number">02</span> Why international clients trust this workflow</p><h2>AI speed. Full engineering supervision.</h2></div>
      ${link('/about/', 'About & stack')}
    </div>
    <div class="trust-grid" id="skills">
      ${site.trustSignals.map((t, i) => `<article class="trust-card"><p class="eyebrow"><span class="blue mono">${e(t.kicker || `0${i + 1}`)}</span></p><h3>${e(t.label)}</h3><p>${e(t.detail)}</p></article>`).join('')}
    </div>
    <ol class="process-strip" aria-label="How engagements work">
      ${site.processSteps.map(step => `<li><span class="blue mono">${e(step.step)}</span><div><strong>${e(step.title)}</strong><span>${e(step.text)}</span></div></li>`).join('')}
    </ol>
    <span id="testimonials" class="legacy-anchor" aria-hidden="true"></span>
  </section>

  <section class="section quick-contact" id="contact">
    <div class="quick-contact-grid">
      <div class="quick-contact-copy">
        <p class="eyebrow"><span class="section-number">03</span> Start in 30 seconds</p>
        <h2>Tell me what you want built around your workflow or API.</h2>
        <p>Describe your Chrome extension, SEO site, business website, CMS, broker API trading app, or iOS tool below—and generate a ready-to-send brief.</p>
        <div class="social-links">${link('/services/', 'All solutions')}${link('/guides/', 'Technical guides')}${link('/tools/', 'Open source')}${link('/contact/', 'Full contact & timezone details')}${link(site.github, 'GitHub')}${link(site.linkedin, 'LinkedIn')}</div>
      </div>
      <div class="contact-card">${briefFormHtml(site, services, true)}</div>
    </div>
  </section>`;
}

export function servicesHubPage(services, projects, site) {
  const bySlug = new Map(projects.map(p => [p.slug, p]));
  return `${pageIntro('Solutions', 'Custom software built to your requirements.', 'From Chrome extensions and SEO websites to responsive static business sites, custom CMS platforms, broker API trading apps, optional-AI web apps, and native iOS utilities.')}
  <section class="service-grid" aria-label="Service offerings">${services.map(s => {
    const proof = bySlug.get(s.proofSlug);
    return `<article class="service-card">
      <p class="eyebrow">${e(s.eyebrow)}</p>
      <h2><a href="/services/${e(s.slug)}/">${e(s.name)}</a></h2>
      <p>${e(s.summary)}</p>
      <ul class="deliverables-list">${s.deliverables.map(d => `<li>${e(d)}</li>`).join('')}</ul>
      <div class="service-card-foot">
        ${link(`/services/${s.slug}/`, 'Explore details & FAQ')}
        ${proof ? link(`/projects/${proof.slug}/`, `Proof: ${proof.name}`) : ''}
      </div>
    </article>`;
  }).join('')}</section>
  <section class="section">${contactBlock(site)}</section>`;
}

export function servicePage(s, allServices, projects, site) {
  const related = projects.filter(p => s.relatedSlugs.includes(p.slug));
  const others = allServices.filter(x => x.slug !== s.slug).slice(0, 3);
  return `<div class="breadcrumb"><a href="/services/">Solutions</a><span aria-hidden="true">/</span><span>${e(s.name)}</span></div>
  <header class="case-intro">
    <p class="eyebrow">${e(s.eyebrow)}</p>
    <h1>${e(s.name)}</h1>
    <p class="lead">${e(s.summary)}</p>
    <div class="hero-actions">
      ${link(`/contact/?service=${s.slug}#project-form`, s.ctaLabel || 'Scope a project', 'button primary')}
      ${link('#proof', 'See real proof', 'button secondary')}
    </div>
  </header>
  <section class="service-columns">
    <article class="service-box"><h2>What you get</h2><ul class="deliverables-list">${s.deliverables.map(d => `<li>${e(d)}</li>`).join('')}</ul></article>
    <article class="service-box"><h2>Who this is for</h2><p>${e(s.whoFor)}</p></article>
    <article class="service-box"><h2>How it works</h2><ol class="steps-list">${s.howItWorks.map(step => `<li>${e(step)}</li>`).join('')}</ol></article>
  </section>
  ${related.length ? `<section class="section" id="proof">${sectionHead('', 'Real proof', 'Shipped products & implementations.', '/projects/', 'All projects')}<div class="project-grid">${related.map((p, idx) => projectCard(p, idx === 0)).join('')}</div></section>` : ''}
  <section class="section" id="faq">
    ${sectionHead('', 'Common questions', 'Scope, security & ownership.')}
    <div class="faq-list">${s.faqs.map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${e(f.q)}</summary><p>${e(f.a)}</p></details>`).join('')}</div>
  </section>
  <section class="section">${contactBlock(site)}</section>
  <section class="section">${sectionHead('', 'More solutions', 'Other ways I can help.', '/services/', 'All solutions')}<div class="archive-list">${others.map(o => `<article><p class="eyebrow">${e(o.eyebrow)}</p><h3>${link(`/services/${o.slug}/`, o.name)}</h3><p>${e(o.summary)}</p></article>`).join('')}</div></section>`;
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
  return `${pageIntro('Work', 'Shipped products, extensions, CMS & apps.', 'Every case study documents desktop/mobile views, engineering architecture, and explicit security checks.')}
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
  const categoryToService = {
    automation: 'workflow-automation',
    travel: 'travel-software',
    trading: 'trading-fintech-tools',
    'ai-finance': 'ai-finance-apps',
    web: p.slug === 'wealthaxis-template' ? 'static-business-sites' : 'custom-web-apps',
    ios: 'ios-privacy-apps'
  };
  const svcSlug = categoryToService[p.category] || 'custom-web-apps';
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
      <nav aria-label="Case study sections">${[['problem', 'The problem'], ['approach', 'The approach'], ['decisions', 'Technical decisions'], ...(p.security ? [['security', 'Security & safety']] : []), ['results', 'What it demonstrates'], ['lessons', 'Scope & lessons']].map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
      <dl>
        <dt>Project type</dt><dd>${e(p.kind)}</dd>
        <dt>Solution area</dt><dd><a href="/services/${e(svcSlug)}/">View matching service →</a></dd>
        ${p.guideSlug ? `<dt>Technical guide</dt><dd><a href="/guides/${e(p.guideSlug)}/">Read architecture guide →</a></dd>` : ''}
      </dl>
    </aside>
    <article class="prose">
      <section id="problem"><h2>The problem</h2><p>${e(p.problem)}</p></section>
      <section id="approach"><h2>The approach</h2><p>${e(p.approach)}</p></section>
      <section id="decisions"><h2>Technical decisions</h2>${p.decisions.map((d, i) => `<h3><span class="blue mono">0${i + 1} /</span> ${e(d.title)}</h3><p>${e(d.text)}</p>`).join('')}</section>
      ${p.security ? `<section id="security" class="security-callout"><h2>Security, safety &amp; supervision</h2><p>${e(p.security)}</p></section>` : ''}
      ${p.secondaryImage ? `<figure class="case-secondary${secondaryIsPortrait ? ' is-portrait' : ''}"><div class="case-secondary-frame"><img src="${e(p.secondaryImage)}" alt="${e(p.secondaryImageAlt)}" width="${p.secondaryImageWidth}" height="${p.secondaryImageHeight}" loading="lazy" decoding="async"></div><figcaption>${e(p.secondaryImageNote)}</figcaption></figure>` : ''}
      <section id="results"><h2>What it demonstrates</h2><ul>${p.results.map(t => `<li>${e(t)}</li>`).join('')}</ul></section>
      <section id="lessons"><h2>Scope &amp; engineering lessons</h2><p>${e(p.limitations)}</p><blockquote>${e(p.lesson)}</blockquote></section>
      ${p.evidence.length ? `<section><h2>Explore the evidence</h2><ul>${p.evidence.map(x => `<li>${link(x.url, x.label)}</li>`).join('')}</ul></section>` : ''}
    </article>
  </div>
  <section class="section">${contactBlock(site)}</section>
  <section class="section">${sectionHead('', 'Keep exploring', 'More from the portfolio.', '/projects/', 'All projects')}<div class="project-grid">${projects.filter(x => x.slug !== p.slug).slice(0, 2).map(x => projectCard(x)).join('')}</div></section>`;
}

export function guidesPage(guides) {
  return `${pageIntro('Guides', 'Practical engineering & automation guides.', 'Real architecture patterns, Chrome extension privacy, optional-AI validation, custom travel CMS design, and safe troubleshooting.')}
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
  return `${pageIntro('About', 'Full-stack engineering, fast AI delivery & full supervision.', 'I’m Yogesh Khatri—an independent engineer helping international and Indian founders, agencies, and businesses turn ideas and APIs into clean, secure shipped software.')}
  <div class="profile-layout">
    <article class="prose">
      <h2>End-to-end delivery, from interface to broker &amp; data APIs.</h2>
      <p>My shipped work covers local-first Chrome extensions (InboxFoundry), end-to-end travel management systems and SEO websites (TravelMore Trips CMS &amp; TravelWithYK), broker API trading applications (Shoonya Analyst, Upstox OAuth &amp; NSE Research), simple expense web apps with optional AI (ExpenseFlow), price-history SEO sites (ApplianceAdda), responsive static business sites (WealthAxis), and offline native iOS apps (SafeShare).</p>
      <h2>Fast AI execution under full human supervision</h2>
      <p>I use AI tooling to build applications fast—without ever shipping unreviewed code. I maintain full engineering supervision across every build: auditing architecture, validating every input and API edge case, checking data privacy, and verifying safety rules manually and with automated tests.</p>
      <h2>Working with international &amp; Indian clients</h2>
      <p>Based in India (IST / UTC+5:30), I maintain 4–5 hours of daily live overlap with UK, European, and APAC teams and deliver overnight sprint progress for US clients. Every engagement includes clean Git repositories, deployment on your Vercel, Cloudflare, or cloud infrastructure, and 100% source-code ownership.</p>
      <div class="about-links">${link('/services/', 'Explore solutions')}${link('/projects/', 'Browse all projects')}${site.resume ? link(site.resume, 'Résumé') : ''}</div>
    </article>
    <aside class="profile-expertise" id="skills" aria-labelledby="expertise-title"><h2 id="expertise-title">Core technical stack</h2>${expertise(site)}</aside>
  </div>
  <section class="section">${contactBlock(site)}</section>`;
}

export function contactPage(site, services) {
  return `${pageIntro('Contact', 'Tell me what you want to build.', 'Share your requirements, broker API, or project idea below—or reach out directly via email. Available for international remote contracts, MVPs, extensions, and custom systems.')}
  <div class="contact-layout" id="project-form">
    <section class="contact-panel" aria-labelledby="brief-title">
      <p class="eyebrow" id="brief-title">Project inquiry</p>
      <h2>Send your project details</h2>
      ${briefFormHtml(site, services, false)}
    </section>
    <aside class="contact-aside">
      <div class="contact-panel">
        <p class="eyebrow">Direct email</p>
        <a class="contact-email" href="mailto:${e(site.email)}">${e(site.email)} <span aria-hidden="true">↗</span></a>
        <div class="hero-actions">
          <button class="button secondary" type="button" data-copy-email="${e(site.email)}" hidden>Copy email address</button>
          <a class="button secondary" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}" target="_blank" rel="noopener noreferrer">Open in Gmail ↗</a>
        </div>
        <p class="aside-meta"><strong>Timezone &amp; overlap:</strong> IST (UTC+5:30) — 4–5h live overlap with UK/EU mornings &amp; overnight execution for US teams.</p>
        <p class="aside-meta"><strong>Typical scope:</strong> Chrome extensions, automations &amp; static sites (1–2 weeks) · Custom CMS, web apps, broker APIs &amp; iOS apps (3–6 weeks) · Full code &amp; IP handover.</p>
        <div class="contact-network">${link(site.linkedin, 'Connect on LinkedIn')}${link(site.github, 'Explore GitHub')}</div>
      </div>
    </aside>
  </div>`;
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
  service,
  project,
  servicesList,
  projectsList,
  buildDate,
  breadcrumbs,
  noTitleSuffix = false
}) {
  const nav = [['/services/', 'Solutions'], ['/projects/', 'Work'], ['/about/', 'About'], ['/contact/', 'Contact']];
  const absolute = src => new URL(src, site.url + '/').href;
  const fullTitle = noTitleSuffix ? title : `${title} | ${site.name}`;
  const personId = site.url + '/#person';
  const orgId = site.url + '/#service';
  const ogAlt = imageAlt || guide?.imageAlt || project?.imageAlt || `${site.name} — ${site.role}`;

  const professionalService = {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: `${site.name} — Software, Extensions & Automation Engineering`,
    url: site.url + '/',
    image: absolute('/images/social-preview.png'),
    email: site.email,
    priceRange: '$$',
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    availableLanguage: ['English', 'Hindi'],
    areaServed: ['United States', 'United Kingdom', 'Canada', 'European Union', 'Australia', 'Singapore', 'United Arab Emirates', 'India', 'Worldwide'],
    provider: { '@id': personId }
  };
  if (servicesList?.length) {
    professionalService.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Software, Extension & Web Services',
      itemListElement: servicesList.map(s => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          url: absolute(`/services/${s.slug}/`)
        }
      }))
    };
  }

  const graph = [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      alternateName: site.alternateName,
      url: site.url + '/',
      email: `mailto:${site.email}`,
      jobTitle: site.role,
      knowsLanguage: ['en', 'hi'],
      knowsAbout: ['Chrome & Browser Extensions', 'Full-Stack Web & Technical SEO', 'Responsive Static Business Websites', 'Custom Management Systems (CMS)', 'Broker API Trading Apps (Shoonya, Upstox)', 'Optional-AI Web Applications', 'Native iOS Swift Apps'],
      sameAs: [site.github, site.linkedin, 'https://applianceadda.in/', 'https://travelwithyk.com/']
    },
    {
      '@type': 'WebSite',
      url: site.url + '/',
      name: site.name,
      description: site.description,
      inLanguage: 'en',
      publisher: { '@id': personId }
    },
    professionalService
  ];

  if (path === '/about/') {
    graph.push({
      '@type': 'ProfilePage',
      url: absolute(path),
      dateModified: buildDate || '2026-11-27',
      mainEntity: { '@id': personId }
    });
  }
  if (path === '/services/' && servicesList?.length) {
    graph.push({
      '@type': 'CollectionPage',
      name: title,
      description,
      url: absolute(path),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: servicesList.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.name,
          url: absolute(`/services/${s.slug}/`)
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
  if (service) {
    graph.push({
      '@type': 'Service',
      name: service.name,
      serviceType: service.tabLabel,
      description: service.seoDescription,
      provider: { '@id': personId },
      url: absolute(path),
      areaServed: 'Worldwide'
    });
    if (service.faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: service.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      });
    }
  }
  if (project) {
    const appNode = {
      '@type': 'SoftwareApplication',
      name: project.name,
      description: project.seoDescription || project.summary,
      applicationCategory: project.schemaCategory || 'BusinessApplication',
      operatingSystem: project.os || 'Web',
      author: { '@id': personId },
      url: project.live ? absolute(project.live) : project.repo || absolute(path),
      screenshot: absolute(project.ogImage || project.image)
    };
    if (project.repo || project.slug === 'usb-rescue' || project.slug === 'inboxfoundry') {
      appNode.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD' };
    }
    graph.push(appNode);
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

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#0B0F14"><title>${e(fullTitle)}</title><meta name="description" content="${e(description)}"><meta name="robots" content="index, follow, max-image-preview:large">${verificationMeta}<link rel="canonical" href="${e(canonicalUrl)}"><link rel="alternate" hreflang="en" href="${e(canonicalUrl)}"><link rel="alternate" hreflang="x-default" href="${e(canonicalUrl)}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><link rel="stylesheet" href="/assets/style.css"><meta property="og:locale" content="en_US"><meta property="og:type" content="${kind}"><meta property="og:title" content="${e(fullTitle)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${e(canonicalUrl)}"><meta property="og:site_name" content="${e(site.name)}"><meta property="og:image" content="${e(absolute(image))}"><meta property="og:image:width" content="${imageWidth}"><meta property="og:image:height" content="${imageHeight}"><meta property="og:image:alt" content="${e(ogAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(fullTitle)}"><meta name="twitter:description" content="${e(description)}"><meta name="twitter:image" content="${e(absolute(image))}"><meta name="twitter:image:alt" content="${e(ogAlt)}"><script src="/assets/theme.js"></script><script src="/assets/site.js" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script></head>
<body><a class="skip-link" href="#main">Skip to content</a><header class="site-header" id="navbar"><nav class="nav-inner container" aria-label="Primary"><a class="wordmark" href="/" aria-label="${e(site.name)} home">yogesh<span class="blue">.</span></a><div class="nav-actions"><button class="theme-toggle" type="button" data-theme-toggle hidden aria-label="Color theme: dark. Activate to use system theme." title="Color theme: dark"><span aria-hidden="true">◐</span></button><button class="nav-toggle" type="button" data-nav-toggle hidden aria-expanded="false" aria-controls="nav-links">Menu <span aria-hidden="true">☰</span></button></div><ul class="nav-links" id="nav-links">${nav.map(([href, label]) => `<li><a href="${href}"${href === '/contact/' ? ' class="nav-contact"' : ''}${path.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav></header><main class="container${path === '/' ? '' : ' inner-page'}" id="main" tabindex="-1">${body}</main><footer class="site-footer"><div class="container footer-inner"><p class="footer-name">${e(site.name)}<span class="copyright">© ${new Date().getUTCFullYear()} · ${e(site.regions || site.location)}</span></p><nav class="footer-links" aria-label="Footer"><a href="/services/">Solutions</a><a href="/projects/">Work</a><a href="/guides/">Guides</a><a href="/tools/">Open Source</a><a href="mailto:${e(site.email)}">Email</a><a href="${e(site.github)}" rel="noopener noreferrer">GitHub</a><a href="${e(site.linkedin)}" rel="noopener noreferrer">LinkedIn</a></nav></div></footer><span class="sr-only" id="copy-status" role="status" aria-live="polite"></span></body></html>`;
}
