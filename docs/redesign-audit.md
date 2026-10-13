# Portfolio redesign audit

13 October 2026. Baseline inspected before editing: local build and the live Vercel homepage. Full-page captures cover 12 principal routes (including every case study) at 360 × 800, 390 × 844, 768 × 1024, 1440 × 900 and 1920 × 1080. Files: `artifacts/redesign/before/`.

## Verified findings and implementation

| Finding | Evidence | Improvement |
| --- | --- | --- |
| Homepage repeats positioning across eight sections | 1440px page height 5,323px; 390px height 6,818px. Separate capabilities, principles, tools, guides and About sections repeat the developer introduction. | Four sections: hero, four selected projects, About/expertise and contact. Guides/tools remain on their existing routes and in the footer. |
| Hero overemphasizes headline and hides contact | Three forced heading lines, desktop type up to 106px; Explore projects and GitHub are the only hero buttons. | Natural wrapping, smaller readable type, View My Work and Contact Me, discreet social links. |
| Navigation competes with hiring path | Six same-weight links, 87px desktop header, 75px mobile header. | Work, About, Contact; compact header, accessible small mobile menu. |
| Cards are visually consistent but lack explicit next steps | Only image/title link to details, arrow is decorative; no demo/source action. ExpenseFlow has four tiny stack badges. | Visible case-study and verified live/source links; at most three technologies per card, readable metadata. |
| Screenshots need clearer evidence | ApplianceAdda/TravelMore show actual products; ExpenseFlow shows actual empty app; NSE shows GitHub README rather than dashboard. | Retain genuine screenshots, attempt a real offline NSE dashboard capture, label sample data accurately. |
| About has decorative and repetitive content | Large monogram, separate six-card skills grid and four principles duplicate home. | Short professional profile and compact centrally maintained expertise list; retain accurate AI-workflow explanation. |
| Contact can be more immediate | Three equally weighted cards followed by a suggested-brief section; mobile page is 1,801px at 360px. | Prioritize direct email, concise professional links and optional copy action; no brief requirements. |
| Typography is smaller than necessary | Eyebrows/badges 10–11px, project descriptions 14px, tracking −.065em on hero. | Legible 12–14px metadata, 16px descriptions, restrained heading tracking. |
| Existing technical foundation is sound | Static generator, 59 pages, centralized JSON, responsive WebP images, canonical/sitemap/robots, theme persistence and reduced-motion CSS. | Reuse framework and components; no new runtime dependencies or backend. |

No horizontal overflow or broken images was found in the 60 baseline page/viewport combinations. The screenshots do not establish existing contrast or keyboard failures; automated accessibility and interaction checks are recorded separately after implementation. All current paths, guide content and legacy home anchors will remain accessible. The configured GitHub Pages canonical origin is retained; `SITE_URL` remains the explicit alternate-host override.

## Content decisions

Existing content inventory records Angular, NestJS, Express and MongoDB as owner-supplied experience; they are not presented as the stack of recent projects. Keep the existing email until a replacement is supplied. No verified résumé or authentic portrait is present. No availability, employment history, response-time promises, testimonials or unmeasured product outcomes will be added.

Final measurements, before/after comparisons, link results and remaining limitations will be recorded in `docs/redesign-validation.md`.
