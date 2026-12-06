---
{
  "slug": "ai-expense-tracking-human-review",
  "seoTitle": "Web Apps with Optional AI Under Supervision",
  "title": "How to build expense and finance web apps with optional supervised AI",
  "description": "Why simple deterministic core apps plus optional human-reviewed AI previews keep finance web apps fast, accurate, and dependable.",
  "platform": "Go · TypeScript · SQLite / Cloudflare D1",
  "category": "AI & Finance",
  "tags": ["AI", "Finance", "Architecture"],
  "difficulty": "Intermediate",
  "risk": "Architecture guide",
  "published": "2026-11-27",
  "updated": "2026-11-27",
  "related": ["export-gmail-emails-attachments-safely", "travel-agency-website-and-operations-crm"],
  "action": {"label": "Build an AI finance tool", "href": "/contact/?service=ai-finance-apps"}
}
---

Adding an LLM to an expense tracker, invoice portal, or bookkeeping workflow feels magical in a demo—until the model guesses the wrong currency, misreads a date, or drops a decimal directly into your database.

## The reliable pattern: Parse, Preview, Review, Save

Instead of letting an AI model call database writes directly, treat AI strictly as a **drafting assistant**:

1. **Deterministic input remains first-class:** Manual entry or CSV import should work instantaneously with zero LLM calls required.
2. **AI returns structured draft fields only:** Whether powered by local Ollama or a cloud API, the model outputs JSON for amount, category, date, and note—never SQL or direct mutations.
3. **Editable preview screen:** The user sees the proposed transaction, corrects any nuance in one tap, and explicitly confirms Save.
4. **Server-side validation:** Go/Node backend code re-checks numeric bounds, currency format, and category validity before committing to SQLite or Cloudflare D1.

## Local-first vs. edge deployment

By sharing a single responsive PWA frontend across both **Go + SQLite** (self-hosted Docker) and **Cloudflare Workers + D1**, teams can choose between strict self-hosted privacy and zero-maintenance global access without rewriting the UI.

Explore the implementation in the [ExpenseFlow case study](/projects/expenseflow/) or review [AI & finance app services](/services/ai-finance-apps/).
