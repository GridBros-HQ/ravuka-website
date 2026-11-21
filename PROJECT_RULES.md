# PROJECT_RULES.md — GridBroz Technologies Website

> **Tagline:** "Build Beyond Boundaries."

These rules govern all development on this project. Every contributor (human or AI) must follow them.

---

## 1. Stack

- **Next.js** (App Router), **TypeScript** (strict), **Tailwind CSS**.
- Do **not** add any other dependency without stating the reason and getting explicit approval first.

## 2. Brand Colours

| Name     | Hex       | Usage notes                                      |
| -------- | --------- | ------------------------------------------------ |
| Emerald  | `#008F55` | Primary brand colour, text, buttons, accents     |
| Emerald Dark | `#007A49` | Small text and button fills on light backgrounds (AA-safe). Not for large decorative use. |
| Yellow   | `#FFD400` | Backgrounds only (never as text on white)        |
| Mint     | `#A8EFC5` | Light accents, highlights, secondary backgrounds |
| White    | `#FFFFFF` | Page backgrounds, card backgrounds               |
| Charcoal | `#17221D` | Body text, headings, text on Yellow backgrounds  |

Text on Mint must be Charcoal. Use brand-emerald only for large text (24px+, or 18.66px+ bold), icons and accents.

- No other colours except neutral tints derived from Charcoal.

## 3. Typography & Visual Style

- **Font:** Inter, loaded via `next/font`.
- Clean, modern, premium SaaS aesthetic.
- Rounded cards, subtle shadows, generous spacing.
- Purposeful animations only — no gratuitous motion.
- No heavy gradients, no clutter, no generic template look.

## 4. Accessibility

- **Yellow on White fails contrast.** Use Yellow only as a background with Charcoal text.
- Use **Emerald or Charcoal** for text on light backgrounds.
- All interactive elements must be **keyboard accessible**.
- Fully **responsive**: mobile, tablet, and desktop.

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
