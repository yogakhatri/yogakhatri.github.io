-- Cloudflare D1 schema for zero-loss 2-step lead & insight capture
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  update_token TEXT NOT NULL,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  service TEXT NOT NULL,
  stages TEXT DEFAULT '',
  budget TEXT DEFAULT '',
  preferred_channel TEXT DEFAULT '',
  message TEXT DEFAULT '',
  pricing_tier TEXT DEFAULT '',
  currency_pref TEXT DEFAULT '',
  gclid TEXT DEFAULT '',
  utm_source TEXT DEFAULT '',
  utm_medium TEXT DEFAULT '',
  utm_campaign TEXT DEFAULT '',
  utm_term TEXT DEFAULT '',
  landing_page TEXT DEFAULT '',
  conversion_page TEXT DEFAULT '',
  referrer TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_service ON leads (service);
