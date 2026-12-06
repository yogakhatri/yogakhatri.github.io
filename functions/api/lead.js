const MAX_BODY_BYTES = 16384;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });

const clean = (val, max = 500) => String(val || '').trim().slice(0, max);
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isValidContact = value => {
  const v = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'email';
  if (v.replace(/\D/g, '').length >= 7 && /^[+\d\s().-]{7,25}$/.test(v)) return 'phone';
  return null;
};

async function parseSafeJson(request, env) {
  if (env?.ALLOWED_ORIGIN) {
    const origin = request.headers.get('Origin') || '';
    if (origin && origin !== env.ALLOWED_ORIGIN) return { error: json({ ok: false, error: 'Origin not allowed' }, 403) };
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return { error: json({ ok: false, error: 'Payload too large' }, 413) };
  try {
    return { data: JSON.parse(raw) };
  } catch {
    return { error: json({ ok: false, error: 'Invalid JSON payload' }, 400) };
  }
}

async function verifyTurnstile(token, secret, ip) {
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const outcome = await res.json().catch(() => null);
  return Boolean(outcome?.success);
}

async function sendResend(env, { to, subject, html, text, replyTo }) {
  if (!env.RESEND_API_KEY || !to) return false;
  const from = env.RESEND_FROM || 'Portfolio Leads <onboarding@resend.dev>';
  const payload = { from, to: Array.isArray(to) ? to : [to], subject, html, text };
  if (replyTo) payload.reply_to = replyTo;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  return res.ok;
}

export async function onRequestPost({ request, env }) {
  const parsed = await parseSafeJson(request, env);
  if (parsed.error) return parsed.error;
  const body = parsed.data;
  if (body.botcheck) return json({ ok: true, leadId: 'ignored' }, 200);

  const name = clean(body.name, 120);
  const contact = clean(body.contact, 160);
  const service = clean(body.service, 80) || 'other';
  const contactKind = isValidContact(contact);
  if (name.length < 2 || !contactKind) {
    return json({ ok: false, error: 'Please enter your name and a valid email or WhatsApp number.' }, 400);
  }

  const ip = request.headers.get('CF-Connecting-IP') || '';
  const turnstileOk = await verifyTurnstile(clean(body.turnstileToken, 2048), env.TURNSTILE_SECRET_KEY, ip);
  if (!turnstileOk) {
    return json({ ok: false, error: 'Security check failed. Please retry.' }, 400);
  }

  const leadId = crypto.randomUUID();
  const tokenBytes = crypto.getRandomValues(new Uint8Array(24));
  const updateToken = Array.from(tokenBytes, b => b.toString(16).padStart(2, '0')).join('');
  const now = new Date().toISOString();

  const record = {
    id: leadId,
    updateToken,
    name,
    contact,
    service,
    pricingTier: clean(body.pricing_tier, 100),
    currencyPref: clean(body.currency_pref, 20),
    gclid: clean(body.gclid, 150),
    utmSource: clean(body.utm_source, 100),
    utmMedium: clean(body.utm_medium, 100),
    utmCampaign: clean(body.utm_campaign, 120),
    utmTerm: clean(body.utm_term, 120),
    landingPage: clean(body.landing_page, 250),
    conversionPage: clean(body.conversion_page, 250),
    referrer: clean(body.referrer, 250),
    now
  };

  let dbSaved = false;
  if (env.DB) {
    try {
      await env.DB.prepare(
        `INSERT INTO leads (id, update_token, name, contact, service, pricing_tier, currency_pref, gclid, utm_source, utm_medium, utm_campaign, utm_term, landing_page, conversion_page, referrer, created_at, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?16)`
      )
        .bind(
          record.id,
          record.updateToken,
          record.name,
          record.contact,
          record.service,
          record.pricingTier,
          record.currencyPref,
          record.gclid,
          record.utmSource,
          record.utmMedium,
          record.utmCampaign,
          record.utmTerm,
          record.landingPage,
          record.conversionPage,
          record.referrer,
          record.now
        )
        .run();
      dbSaved = true;
    } catch {
      dbSaved = false;
    }
  }

  const rows = [
    ['Name', record.name],
    ['Contact', `${record.contact} (${contactKind})`],
    ['Project Area', record.service],
    ['Selected Tier', record.pricingTier || 'Not picked yet'],
    ['Currency View', record.currencyPref || 'INR+USD'],
    ['Conversion Page', record.conversionPage || '-'],
    ['Landing Page', record.landingPage || '-'],
    ['GCLID', record.gclid || '-'],
    ['UTM', [record.utmSource, record.utmMedium, record.utmCampaign, record.utmTerm].filter(Boolean).join(' / ') || '-'],
    ['Referrer', record.referrer || '-'],
    ['Lead ID', record.id]
  ];
  const emailSent = await sendResend(env, {
    to: env.NOTIFY_EMAIL,
    replyTo: contactKind === 'email' ? record.contact : undefined,
    subject: `[New Lead] ${record.service} — ${record.name}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    html: `<h2>New Step-1 Project Lead</h2><table border="0" cellpadding="6">${rows.map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join('')}</table>`
  });

  if (contactKind === 'email' && env.RESEND_FROM) {
    await sendResend(env, {
      to: record.contact,
      replyTo: env.NOTIFY_EMAIL || undefined,
      subject: `Received your project inquiry (${record.service}) — Yogesh Khatri`,
      text: `Hi ${record.name},\n\nThanks for reaching out about "${record.service}". I received your details and typically reply within 1 business day.\n\nBest,\nYogesh Khatri`,
      html: `<p>Hi ${esc(record.name)},</p><p>Thanks for reaching out about <strong>${esc(record.service)}</strong>. I received your details and typically reply within 1 business day.</p><p>Best,<br>Yogesh Khatri</p>`
    }).catch(() => {});
  }

  if (!dbSaved && !emailSent) {
    return json({ ok: false, error: 'Lead backend is not yet configured with D1 or Resend.' }, 503);
  }
  return json({ ok: true, leadId: record.id, updateToken: record.updateToken });
}

export async function onRequestPatch({ request, env }) {
  const parsed = await parseSafeJson(request, env);
  if (parsed.error) return parsed.error;
  const body = parsed.data;

  const leadId = clean(body.leadId, 80);
  const updateToken = clean(body.updateToken, 80);
  if (!leadId || !updateToken) return json({ ok: false, error: 'Missing lead token' }, 400);

  const stages = Array.isArray(body.stages) ? body.stages.map(s => clean(s, 80)).filter(Boolean).join(', ') : clean(body.stages, 300);
  const budget = clean(body.budget, 120);
  const preferredChannel = clean(body.preferredChannel, 40);
  const message = clean(body.message, 2500);
  const now = new Date().toISOString();

  let row = null;
  if (env.DB) {
    const existing = await env.DB.prepare('SELECT id, name, contact, service, update_token FROM leads WHERE id = ?1').bind(leadId).first();
    if (!existing || existing.update_token !== updateToken) {
      return json({ ok: false, error: 'Unauthorized lead update' }, 403);
    }
    row = existing;
    await env.DB.prepare(
      'UPDATE leads SET stages = ?1, budget = ?2, preferred_channel = ?3, message = ?4, updated_at = ?5 WHERE id = ?6'
    )
      .bind(stages, budget, preferredChannel, message, now, leadId)
      .run();
  }

  const rows = [
    ['Lead ID', leadId],
    ['Name', row?.name || clean(body.name, 120)],
    ['Contact', row?.contact || clean(body.contact, 160)],
    ['Project Area', row?.service || clean(body.service, 80)],
    ['Starting Stage', stages || '-'],
    ['Budget / Tier', budget || '-'],
    ['Preferred Channel', preferredChannel || '-'],
    ['Requirements / Notes', message || '-']
  ];
  await sendResend(env, {
    to: env.NOTIFY_EMAIL,
    subject: `[Lead Insights Added] ${row?.name || leadId} — ${preferredChannel || 'Update'}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    html: `<h2>Step-2 Project Insights Added</h2><table border="0" cellpadding="6">${rows.map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join('')}</table>`
  }).catch(() => {});

  return json({ ok: true, updated: true });
}
