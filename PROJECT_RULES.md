# PROJECT_RULES.md — Ravuka Technologies Website

> **Tagline:** "Build Beyond Boundaries."

These rules govern all development on this project. Every contributor (human or AI) must follow them.

---

## 1. Stack

- **Next.js** (App Router), **TypeScript** (strict), **Tailwind CSS**.
- Do **not** add any other dependency without stating the reason and getting explicit approval first.

## 2. Brand Colours

| Name | Hex | Role |
| --- | --- | --- |
| Midnight Navy | `#090B20` | Main background, navigation, footer, dashboards |
| Neon Pink | `#FF168F` | Primary CTA buttons, highlights, active nav, selected items |
| Electric Purple | `#7426D9` | Secondary gradient colour, cards, background lighting. Never used as text |
| Sunset Orange | `#FF9D35` | Secondary highlights, feature indicators, promos |
| Golden Yellow | `#FFD400` | Badges, key statistics, premium accents |
| Neon Cyan | `#00D5E8` | Secondary buttons, links, charts, technical icons, focus rings |
| White | `#FFFFFF` | Headings and body text on dark backgrounds |

- Brand gradient: Pink to Purple to Orange (`bg-brand-gradient`). Use only for buttons, branding and selected highlights, not for every card.
- No other colours. Surfaces use White at low opacity (for example bg-white/5, border-white/10) over Navy.
- The visual style is original to Ravuka Technologies. Never copy another brand's logo, art or assets.
- Always use the Tailwind tokens (brand-*), never hard-coded hex values in components.

## 3. Typography & Visual Style

- Headings: Oxanium (`font-display`), bold, loaded via next/font. Slight italic allowed for hero headings only.
- Body, navigation, forms, interface: Inter via next/font.
- Premium cinematic neon look on the homepage; professional SaaS clarity everywhere else. Subtle glassmorphism, rounded cards, controlled glow, purposeful animation only.
- Usability always beats aesthetics. Not every element may glow or have a gradient.

## 4. Accessibility

- Body text is White on Navy. Never use neon colours for long paragraphs.
- Text on Pink, Orange, Yellow or Cyan fills is Navy. White text on Pink only at 18.66px bold or larger.
- Purple is never text on Navy (2.8:1). Use it for fills, borders and lighting.
- Dark overlays behind any text placed over images.
- Focus ring: 2px Cyan outline with offset. Every interactive element is keyboard accessible with visible hover, focus, active and disabled states.
- Respect prefers-reduced-motion. Fully responsive on mobile, tablet and desktop.

## 5. Content Integrity

- **Never invent content:** no fake testimonials, clients, projects, statistics, or prices.
- Use clearly marked `<!-- TODO: ... -->` or `{/* TODO: ... */}` placeholders instead.

## 6. Workflow

- Work in **small steps**.
- After each task, report:
  1. What changed.
  2. How it was tested.
  3. Anything that could not be tested.
- Never claim something works unless it was actually run.

## 7. Quality Gates

- Run **lint**, **type-check**, and **build** after each task.
- Fix all errors before reporting the task as done.

## 8. Git Discipline

- Make **small, clearly named** commits.
- Do **not** push anything.

## 9. Secrets

- Never put secrets in the repo.
- Use `.env.local` for secrets locally.
- Maintain a `.env.example` with placeholder keys (no real values).
