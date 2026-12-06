import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { onRequestPost, onRequestPatch } from '../functions/api/lead.js';
import { layout, home, contactPage } from '../scripts/templates.mjs';

function createMockDb() {
  const rows = new Map();
  return {
    rows,
    prepare(sql) {
      let args = [];
      return {
        bind(...params) { args = params; return this; },
        async run() {
          if (sql.startsWith('INSERT INTO leads')) {
            const [id, update_token, name, contact, service, pricing_tier, currency_pref, gclid, utm_source, utm_medium, utm_campaign, utm_term, landing_page, conversion_page, referrer, created_at] = args;
            rows.set(id, { id, update_token, name, contact, service, pricing_tier, currency_pref, gclid, utm_source, utm_medium, utm_campaign, utm_term, landing_page, conversion_page, referrer, created_at });
          } else if (sql.startsWith('UPDATE leads')) {
            const [stages, budget, preferred_channel, message, updated_at, id] = args;
            const current = rows.get(id);
            rows.set(id, { ...current, stages, budget, preferred_channel, message, updated_at });
          }
          return { success: true };
        },
        async first() {
          return rows.get(args[0]) || null;
        }
      };
    }
  };
}

test('lead API saves Step 1 into D1, verifies Turnstile, sends Resend, and enriches Step 2', async t => {
  const originalFetch = globalThis.fetch;
  const fetchCalls = [];
  globalThis.fetch = async (url, init) => {
    fetchCalls.push({ url: String(url), init });
    if (String(url).includes('turnstile')) {
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }
    if (String(url).includes('resend.com')) {
      return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
    }
    throw new Error(`Unexpected fetch: ${url}`);
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const db = createMockDb();
  const env = {
    DB: db,
    TURNSTILE_SECRET_KEY: 'secret-test',
    RESEND_API_KEY: 're_test',
    RESEND_FROM: 'Yogesh <hello@example.com>',
    NOTIFY_EMAIL: 'yogesh@example.com'
  };

  // Invalid contact returns 400
  const badRes = await onRequestPost({
    request: new Request('https://example.com/api/lead', {
      method: 'POST',
      body: JSON.stringify({ name: 'Alex', contact: 'not-valid', service: 'broker-api-trading-apps' })
    }),
    env
  });
  assert.equal(badRes.status, 400);

  // Oversized payload returns 413
  const bigRes = await onRequestPost({
    request: new Request('https://example.com/api/lead', {
      method: 'POST',
      body: JSON.stringify({ name: 'Alex', contact: 'alex@example.com', service: 'x'.repeat(17000) })
    }),
    env
  });
  assert.equal(bigRes.status, 413);

  // Valid Step 1 submission stores lead + GCLID and returns token
  const step1Res = await onRequestPost({
    request: new Request('https://example.com/api/lead', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Alex Rivera',
        contact: 'alex@company.com',
        service: 'broker-api-trading-apps',
        gclid: 'EAIaIQobChMI123',
        utm_source: 'google',
        landing_page: '/broker-api-trading-apps/',
        conversion_page: '/broker-api-trading-apps/',
        turnstileToken: 'tok_ok'
      })
    }),
    env
  });
  assert.equal(step1Res.status, 200);
  const step1Json = await step1Res.json();
  assert.equal(step1Json.ok, true);
  assert.ok(step1Json.leadId && step1Json.updateToken);
  assert.equal(db.rows.get(step1Json.leadId).gclid, 'EAIaIQobChMI123');

  // Wrong token rejected on PATCH
  const badPatch = await onRequestPatch({
    request: new Request('https://example.com/api/lead', {
      method: 'PATCH',
      body: JSON.stringify({ leadId: step1Json.leadId, updateToken: 'wrong-token', message: 'hack' })
    }),
    env
  });
  assert.equal(badPatch.status, 403);

  // Valid Step 2 PATCH enriches stored record
  const patchRes = await onRequestPatch({
    request: new Request('https://example.com/api/lead', {
      method: 'PATCH',
      body: JSON.stringify({
        leadId: step1Json.leadId,
        updateToken: step1Json.updateToken,
        stages: ['New build from scratch', 'Broker API / Static-IP setup'],
        budget: 'Focused Build (From ₹35,000 / $650)',
        preferredChannel: 'WhatsApp',
        message: 'Shoonya intraday desk with daily loss cutoff'
      })
    }),
    env
  });
  assert.equal(patchRes.status, 200);
  const stored = db.rows.get(step1Json.leadId);
  assert.match(stored.stages, /Static-IP setup/);
  assert.equal(stored.preferred_channel, 'WhatsApp');
  assert.equal(fetchCalls.filter(c => c.url.includes('resend.com')).length, 3);
});

test('add-later site.json config slots activate WhatsApp, Cal.com, Turnstile, Headshot, Video, and Clarity cleanly', async () => {
  const [site, services, pricing, projects] = await Promise.all([
    readFile(new URL('../content/site.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('../content/services.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('../content/pricing.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('../content/projects.json', import.meta.url), 'utf8').then(JSON.parse)
  ]);

  const configuredSite = {
    ...site,
    url: 'https://yogeshkhatri.com',
    email: 'yogesh@yogeshkhatri.com',
    whatsapp: '+91 98765 43210',
    bookingUrl: 'https://cal.com/yogesh/15min',
    leadEndpoint: '/api/lead',
    turnstileSiteKey: '0x4AAAAAAATEST',
    clarityId: 'abc123def4',
    headshot: { src: '/images/social-preview.png', alt: 'Yogesh portrait', width: 400, height: 400 },
    walkthroughVideo: { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', poster: '/images/shoonya-analyst.jpg', duration: '75s' }
  };

  const body = home(configuredSite, projects, services, pricing);
  const html = layout({
    site: configuredSite,
    path: '/',
    title: 'Test Home',
    description: configuredSite.description,
    body,
    buildDate: '2026-12-06',
    hasForm: true,
    noTitleSuffix: true
  });

  assert.match(html, /https:\/\/wa\.me\/919876543210/);
  assert.match(html, /https:\/\/cal\.com\/yogesh\/15min/);
  assert.match(html, /data-lead-endpoint="\/api\/lead"/);
  assert.match(html, /data-sitekey="0x4AAAAAAATEST"/);
  assert.match(html, /challenges\.cloudflare\.com\/turnstile\/v0\/api\.js/);
  assert.match(html, /data-clarity-id="abc123def4"/);
  assert.match(html, /class="avatar avatar-sm"/);
  assert.match(html, /data-video-facade/);

  const contactHtml = contactPage(configuredSite, pricing);
  assert.match(contactHtml, /yogesh@yogeshkhatri\.com/);
  assert.match(contactHtml, /Book 15-min Call/);
});
