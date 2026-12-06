import { marked, Renderer } from '../vendor/marked/marked.mjs';

export const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const slugify = value => String(value).normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
export const safeUrl = value => {
  if (typeof value !== 'string' || !value.trim() || /[\u0000-\u0020\u007f\\]/.test(value)) throw new Error(`Invalid URL: ${value}`);
  if (/^(https?:\/\/|mailto:|\/(?!\/)|#|\.\.?\/)/i.test(value) || !/^[\w+-]+:|^\/\//.test(value)) return value;
  throw new Error(`Unsupported URL: ${value}`);
};
export const dateLabel = value => new Intl.DateTimeFormat('en', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${value}T00:00:00Z`));

/** Parse JSON frontmatter (a YAML-compatible subset) and validate publication metadata. */
export function parseGuide(source, filename = 'guide') {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error(`${filename}: expected JSON frontmatter between --- delimiters`);
  const meta = JSON.parse(match[1]);
  for (const field of ['slug','title','description','platform','category','difficulty','risk','published','updated']) {
    if (typeof meta[field] !== 'string' || !meta[field].trim()) throw new Error(`${filename}: missing ${field}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug)) throw new Error(`${filename}: invalid slug`);
  for (const field of ['published','updated','lastTested']) {
    if (meta[field] !== undefined && (!/^\d{4}-\d{2}-\d{2}$/.test(meta[field]) || new Date(`${meta[field]}T00:00:00Z`).toISOString().slice(0,10) !== meta[field])) throw new Error(`${filename}: invalid ${field}`);
  }
  if (meta.updated < meta.published) throw new Error(`${filename}: updated predates publication`);
  if (!Array.isArray(meta.tags) || !meta.tags.every(tag => typeof tag === 'string')) throw new Error(`${filename}: tags must be strings`);
  if (!Array.isArray(meta.related) || !meta.related.every(slug => typeof slug === 'string')) throw new Error(`${filename}: related must be an array of slugs`);
  if (meta.image && !meta.imageAlt) throw new Error(`${filename}: image requires descriptive imageAlt`);
  if (meta.action) { safeUrl(meta.action.href); if (!meta.action.label) throw new Error(`${filename}: action label required`); }
  const rendered = renderMarkdown(match[2]);
  const words = match[2].trim().split(/\s+/).filter(Boolean).length;
  return { ...meta, ...rendered, words, minutes: Math.max(1, Math.ceil(words / 200)) };
}

export function renderMarkdown(source) {
  const renderer = new Renderer();
  const toc = [];
  const counts = new Map();
  renderer.heading = function ({depth, tokens, text}) {
    if (depth === 1) throw new Error('Guide body starts at heading level 2; the template provides its title');
    const plain = text.replace(/<[^>]*>/g,'').replace(/[*`_]/g, '');
    const base = slugify(plain) || 'section';
    const count = counts.get(base) || 0;
    counts.set(base, count + 1);
    const id = count ? `${base}-${count+1}` : base;
    if (depth <= 3) toc.push({depth,id,text:plain});
    return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
  };
  renderer.html = ({text}) => escape(text);
  renderer.link = function ({href,title,tokens}) {
    return `<a href="${escape(safeUrl(href))}"${title ? ` title="${escape(title)}"` : ''}>${this.parser.parseInline(tokens)}</a>`;
  };
  renderer.image = ({href,text}) => `<img src="${escape(safeUrl(href))}" alt="${escape(text)}" loading="lazy" decoding="async">`;
  renderer.blockquote = function ({tokens}) {
    let body = this.parser.parse(tokens);
    const alert = body.match(/^<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s|<br\s*\/?>)*/);
    if (!alert) return `<blockquote>${body}</blockquote>`;
    body = body.replace(alert[0],'<p>');
    return `<aside class="callout${['WARNING','CAUTION'].includes(alert[1])?' warning':''}" aria-label="${alert[1].toLowerCase()}"><strong>${escape(alert[1])}</strong>${body}</aside>`;
  };
  renderer.code = ({text,lang}) => `<div class="code-block"><div class="code-toolbar"><span>${escape(lang || 'Command')}</span><button type="button" data-copy aria-label="Copy code block">Copy</button></div><pre tabindex="0" aria-label="Code example"><code>${escape(text)}</code></pre></div>`;
  renderer.table = function (token) { return `<div class="table-scroll" tabindex="0" role="region" aria-label="Scrollable reference table">${Renderer.prototype.table.call(this, token)}</div>`; };
  return {html:marked.parse(source,{renderer,gfm:true}),toc};
}
