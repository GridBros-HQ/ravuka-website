# GridBroz Technologies Website

> **Tagline:** Build Beyond Boundaries.

Official company website for GridBroz Technologies, engineered with modern web standards, strict accessibility, and brand consistency.

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Typography:** Inter (via `next/font`)
- **Code Quality:** ESLint, Prettier

---

## Brand Colours

- **Emerald:** `#008F55` (Primary brand, text, buttons, accents)
- **Yellow:** `#FFD400` (Backgrounds only with Charcoal text — never text on white)
- **Mint:** `#A8EFC5` (Accents, highlights, badges, light backgrounds)
- **White:** `#FFFFFF` (Base backgrounds, card surfaces)
- **Charcoal:** `#17221D` (Body text, headings, text on yellow surfaces)

---

## Project Structure

```text
gridbroz-website/
├── public/
│   └── brand/               # Brand logos, icons, and static visual assets
├── src/
│   ├── app/                 # Next.js App Router (pages, layouts, globals.css)
│   ├── components/
│   │   ├── layout/          # Navigation, Header, Footer, Page containers
│   │   ├── sections/        # Page sections (Hero, Features, Services, etc.)
│   │   └── ui/              # Reusable base UI elements (Buttons, Cards, Badges)
│   ├── content/             # Structured copy, data, and placeholder content
│   └── lib/                 # Shared utilities, helpers, and configurations
├── .env.example             # Template for local environment variables
├── .gitignore               # Ignored files (secrets, build artifacts, node_modules)
├── .prettierrc              # Code formatting rules
├── eslint.config.mjs        # Linting rules
├── next.config.ts           # Next.js configuration
├── package.json             # Scripts & dependencies
├── PROJECT_RULES.md         # Core development and architectural guidelines
├── README.md                # Project documentation and guide
└── tsconfig.json            # Strict TypeScript configuration
```

---

## Getting Started

### 1. Prerequisites

- Node.js 18.18+ or Node.js 20+
- npm (or pnpm/yarn)

### 2. Installation

```bash
npm install
```

### 3. Environment Setup

Copy `.env.example` to create your local environment file:

```bash
cp .env.example .env.local
```

### 4. Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint code checks
- `npm run typecheck` - Run TypeScript compiler check without emitting files
- `npm run format` - Format files with Prettier
