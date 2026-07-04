# FiveOrbit.tech — Complete Website Build Plan

> Author: FiveOrbit Team  
> Domain: fiveorbit.tech  
> Last Updated: July 2025  
> Estimated Build Time: 1–2 days

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & Rationale](#2-tech-stack--rationale)
3. [Folder Structure](#3-folder-structure)
4. [Environment Setup](#4-environment-setup)
5. [Design System](#5-design-system)
6. [Component Specifications](#6-component-specifications)
7. [Page Assembly](#7-page-assembly)
8. [Animation System](#8-animation-system)
9. [SEO & Metadata](#9-seo--metadata)
10. [Performance Strategy](#10-performance-strategy)
11. [Deployment — Cloudflare Pages](#11-deployment--cloudflare-pages)
12. [QA Checklist](#12-qa-checklist)
13. [Future Roadmap](#13-future-roadmap)
14. [Completion Checklist](#14-completion-checklist)

---

## 1. Project Overview

**FiveOrbit** is a B2B SaaS and software development company. This website is the company's primary marketing presence at `fiveorbit.tech`. It must:

- Clearly communicate what FiveOrbit does and who it's for
- Rank well on Google for searches like "custom ERP development India", "AI software company", "CRM development Bangalore"
- Load fast, look premium, and convert visitors to booked calls
- Be easy to extend later with a blog, case studies, contact form, and pricing page
- Deploy automatically on every push to `main` via Cloudflare Pages

### What this is NOT
- This is not a web app. No auth, no database connections, no APIs (yet).
- This is a **static marketing website** generated with Next.js Static Site Generation (SSG).
- It will eventually grow into a full company site but starts lean.

---

## 2. Tech Stack & Rationale

| Layer         | Choice                          | Why                                                                 |
|---------------|---------------------------------|---------------------------------------------------------------------|
| Framework     | Next.js 15 (App Router)         | SSG/SSR out of the box, built-in image optimization, metadata API   |
| Language      | TypeScript                      | Type safety, better DX, fewer bugs                                  |
| Styling       | Tailwind CSS v4                 | Utility-first, no unused CSS, excellent dark mode support           |
| Animations    | Framer Motion                   | Production-grade React animation library, scroll-reveal support     |
| Icons         | Lucide React                    | Clean, consistent, tree-shakeable SVG icons                         |
| Fonts         | Google Fonts (next/font)        | Zero-CLS font loading with font-display swap                        |
| Smooth Scroll | Lenis                           | Buttery smooth scroll experience matching the premium look          |
| Deployment    | Cloudflare Pages                | Already using Cloudflare, instant global CDN, free tier             |
| Analytics     | Cloudflare Web Analytics        | Privacy-first, no cookies, 1 script tag                             |
| Forms (later) | Resend API + Cloudflare Workers | Email delivery infrastructure already in ecosystem                  |

### Why Next.js over Vite
For a marketing website, SEO is the primary concern. Next.js generates fully pre-rendered HTML at build time (SSG), meaning search engine crawlers see complete content immediately without needing to execute JavaScript. A Vite React SPA serves an empty HTML shell and requires JavaScript to render — which is worse for SEO, especially on slower crawl budgets.

Additionally, Next.js provides:
- Built-in `<Image>` component with WebP conversion and lazy loading
- Built-in metadata API for Open Graph, Twitter cards, structured data
- Built-in sitemap and robots.txt generation via route handlers
- Zero-config TypeScript
- Incremental Static Regeneration (ISR) for future dynamic sections like blog posts

---

## 3. Folder Structure

```
fiveorbit-website/
│
├── app/                            ← Next.js App Router
│   ├── layout.tsx                  ← Root layout: fonts, metadata, Lenis, Navbar, Footer
│   ├── page.tsx                    ← Home page: imports and assembles all sections
│   ├── sitemap.ts                  ← Generates /sitemap.xml automatically
│   ├── robots.ts                   ← Generates /robots.txt automatically
│   ├── not-found.tsx               ← Custom 404 page
│   └── globals.css                 ← Global CSS: variables, resets, base styles
│
├── components/                     ← All UI components
│   ├── Navbar.tsx                  ← Top navigation
│   ├── Hero.tsx                    ← Hero section with animated blobs
│   ├── TrustedBy.tsx               ← Scrolling marquee / trust badges
│   ├── Services.tsx                ← 6 service cards
│   ├── WhyUs.tsx                   ← Reasons to choose FiveOrbit
│   ├── Process.tsx                 ← 7-step process timeline
│   ├── Portfolio.tsx               ← Portfolio grid (coming soon initially)
│   ├── Testimonials.tsx            ← Client testimonials (coming soon initially)
│   ├── CTA.tsx                     ← Bottom call-to-action section
│   └── Footer.tsx                  ← Site footer
│
├── lib/
│   ├── animations.ts               ← Shared Framer Motion variants
│   └── constants.ts                ← Site-wide constants (nav links, services list, etc.)
│
├── hooks/
│   └── useSmoothScroll.ts          ← Lenis smooth scroll hook
│
├── public/
│   ├── favicon.ico
│   ├── favicon-32x32.png
│   ├── favicon-16x16.png
│   ├── apple-touch-icon.png
│   ├── og-image.png                ← 1200×630 Open Graph image
│   ├── logo.svg                    ← FiveOrbit logo SVG
│   └── site.webmanifest
│
├── styles/                         ← Additional CSS if needed
│
├── next.config.ts                  ← Next.js configuration
├── tailwind.config.ts              ← Tailwind configuration with custom tokens
├── tsconfig.json
├── postcss.config.mjs
├── .env.local                      ← Environment variables (empty for now)
├── .gitignore
├── package.json
└── README.md
```

---

## 4. Environment Setup

### Step 1 — Scaffold the Project

```bash
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --src-dir=false \
  --import-alias="@/*" \
  --no-eslint
```

Run this in the project directory. The `.` installs in the current folder.

### Step 2 — Install Dependencies

```bash
npm install framer-motion lucide-react lenis
npm install -D @types/node
```

### Step 3 — Configure Tailwind

In `tailwind.config.ts`, extend the default theme with FiveOrbit tokens:

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        card: '#0F172A',
        primary: '#3B82F6',
        accent: '#8B5CF6',
        muted: '#94A3B8',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 8s infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
}

export default config
```

### Step 4 — Global CSS

In `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-base: #050816;
  --bg-card: #0F172A;
  --primary: #3B82F6;
  --accent: #8B5CF6;
  --text: #FFFFFF;
  --text-muted: #94A3B8;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg-base);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Space Grotesk', sans-serif;
}

::selection {
  background: #3B82F6;
  color: white;
}

/* Glass card utility */
.glass {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Gradient text utility */
.gradient-text {
  background: linear-gradient(135deg, #3B82F6, #8B5CF6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Glow effects */
.glow-blue {
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}

.glow-purple {
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
}
```

### Step 5 — Next.js Config

```ts
// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',          // Static export for Cloudflare Pages
  images: {
    unoptimized: true,       // Required for static export
  },
  trailingSlash: true,
}

export default nextConfig
```

> **Note:** Use `output: 'export'` for Cloudflare Pages static deployment. If you later need SSR (for a blog with ISR or server actions), switch to `@cloudflare/next-on-pages`.

---

## 5. Design System

### Visual Identity

| Element        | Value / Rule                                        |
|----------------|-----------------------------------------------------|
| Background     | `#050816` — near-black, space-like                 |
| Card surface   | `#0F172A` — slightly lighter than bg               |
| Primary        | `#3B82F6` — electric blue, used for CTAs           |
| Accent         | `#8B5CF6` — purple, used for gradients             |
| Text           | `#FFFFFF` — white                                  |
| Muted text     | `#94A3B8` — slate-400, for descriptions            |
| Border         | `rgba(255,255,255,0.08)` — almost invisible        |
| Border hover   | `rgba(59,130,246,0.5)` — blue glow on hover        |
| Border radius  | `1rem` (16px) for cards, `0.5rem` (8px) for buttons|

### Typography Scale

| Element        | Font          | Size      | Weight |
|----------------|---------------|-----------|--------|
| Hero H1        | Space Grotesk | 4–5rem    | 700    |
| Section H2     | Space Grotesk | 2.5–3rem  | 700    |
| Card H3        | Space Grotesk | 1.25rem   | 600    |
| Body           | Inter         | 1rem      | 400    |
| Caption/muted  | Inter         | 0.875rem  | 400    |
| Button         | Inter         | 0.875rem  | 500    |

### Spacing Rhythm

Use multiples of 4px (Tailwind defaults). Sections get `py-24` (96px top/bottom). Cards get `p-6` or `p-8`. Gap between grid items: `gap-6` or `gap-8`.

### Reusable Primitives (implement as Tailwind class groups)

```
GlassCard      → glass rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300
GradientText   → gradient-text font-heading font-bold
GlowButton     → bg-primary text-white px-6 py-3 rounded-lg glow-blue hover:opacity-90 transition-all
GhostButton    → border border-white/20 text-white px-6 py-3 rounded-lg hover:border-primary transition-all
SectionLabel   → text-primary text-sm font-medium uppercase tracking-widest
```

---

## 6. Component Specifications

### 6.1 `Navbar.tsx`

**Purpose:** Global navigation. Sticky at top. Transitions from transparent to frosted glass on scroll.

**Layout:**
```
[ Logo ]   [ Services · Process · Portfolio · Contact ]   [ Book a Call → ]
```

**Behavior:**
- On mount: `background: transparent`, `border: transparent`
- On scroll past 50px: `background: rgba(5,8,22,0.8)`, `backdrop-filter: blur(20px)`, `border-bottom: 1px solid rgba(255,255,255,0.08)`
- Transition driven by `useScroll` from Framer Motion + `useMotionValueEvent`
- Mobile (< 768px): hamburger icon (Lucide `Menu`), slides open a drawer with nav links + CTA

**Props:** None (reads its own scroll state)

**Key implementation notes:**
- Use `position: fixed`, `top: 0`, `left: 0`, `right: 0`, `z-index: 50`
- Logo: "Five**Orbit**" — "Five" in white, "Orbit" in gradient-text
- Nav links are smooth scroll anchors (`href="#services"`, etc.)

---

### 6.2 `Hero.tsx`

**Purpose:** First thing a visitor sees. Must communicate value immediately and push to CTA.

**Layout (centered, full viewport height):**
```
          [ Badge: Trusted by 10+ Startups & Teams ]
          
    Building Software That Helps
         Businesses Grow.

    Custom web applications, AI-powered solutions, ERP systems,
    automation, and scalable software built for modern businesses.
    
    [ Book Free Consultation ]    [ View Services → ]
    
    ↓  (scroll indicator)
```

**Background:**
- Absolute-positioned animated gradient blobs (CSS `animation: blob`)
- Blob 1: `#3B82F6` (blue), top-left, `animation-delay: 0s`
- Blob 2: `#8B5CF6` (purple), top-right, `animation-delay: 2s`
- Blob 3: `#3B82F6` (blue), bottom-center, `animation-delay: 4s`
- All blobs: `filter: blur(80px)`, `opacity: 0.15`, `border-radius: 50%`, size ~600px
- Grid overlay: `background-image: url("data:image/svg+xml...")` with subtle dot grid

**Animations (Framer Motion):**
- Badge: `fadeUp` with `delay: 0`
- H1: `fadeUp` with `delay: 0.1`, staggered words
- Subtext: `fadeUp` with `delay: 0.2`
- Buttons: `fadeUp` with `delay: 0.3`
- Scroll indicator: `animate={{ y: [0, 8, 0] }}` loop

**Copy:**
- Badge: `"✦ Trusted by Startups, Businesses & Growing Teams"`
- H1: `"Building Software That Helps Businesses Grow."`
- Sub: `"Custom web applications, AI-powered solutions, ERP systems, automation, and scalable software built for modern businesses."`
- CTA 1: `"Book Free Consultation"` → primary button with glow
- CTA 2: `"View Services →"` → ghost button

---

### 6.3 `TrustedBy.tsx`

**Purpose:** Social proof through category recognition (before real logos are available).

**Layout:**
```
─────────────────────────────────────────────────────
  Trusted by teams at
  
  [ Startups ]  [ Businesses ]  [ Colleges ]  [ Growing Teams ]  [ ... repeat ]
─────────────────────────────────────────────────────
```

**Implementation:**
- Scrolling marquee using CSS `animation: marquee` on a duplicated list
- Items: styled as pill badges `border border-white/10 text-muted text-sm px-4 py-2 rounded-full`
- Wrap in `overflow: hidden` container
- Left/right fade masks: `mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent)`

**Items (initial):**
`Startups` · `Businesses` · `Educational Institutions` · `Growing Teams` · `SMEs` · `Tech Companies` · `Product Teams`

---

### 6.4 `Services.tsx`

**Purpose:** Showcase the six core service offerings with clear icons and descriptions.

**Layout:**
```
[ Section label: "What We Build" ]
[ Section title: "Services Designed for Modern Businesses" ]
[ Section subtitle: short description ]

[ Card ]  [ Card ]  [ Card ]
[ Card ]  [ Card ]  [ Card ]
```

Grid: 3 columns on desktop, 2 on tablet, 1 on mobile.

**Service Cards — Full Spec:**

| # | Title                    | Icon (Lucide)   | Description                                                                 |
|---|--------------------------|-----------------|-----------------------------------------------------------------------------|
| 1 | Custom Web Development   | `Globe`         | Scalable, fast, and beautiful web applications tailored to your business needs. |
| 2 | ERP Systems              | `LayoutDashboard`| End-to-end enterprise resource planning systems — finance, HR, inventory, and more. |
| 3 | CRM Development          | `Users`         | Custom customer relationship management tools that fit your sales workflow. |
| 4 | AI Integrations          | `Cpu`           | Embed AI into your existing software — chatbots, recommendation engines, analytics. |
| 5 | Automation               | `Zap`           | Eliminate repetitive tasks with smart automation — workflows, triggers, bots. |
| 6 | Cloud Solutions          | `Cloud`         | Architect and deploy scalable, secure infrastructure on AWS, GCP, or Cloudflare. |

**Card anatomy:**
```
┌─────────────────────────────────┐
│  [ Icon in gradient circle ]    │
│                                 │
│  Title                          │
│  Description text in muted      │
│                                 │
│  Learn more →                   │
└─────────────────────────────────┘
```

**Hover behavior:**
- `border` transitions from `rgba(255,255,255,0.08)` → `rgba(59,130,246,0.5)`
- `translateY(-4px)` lift
- Icon circle gets `glow-blue`
- Transition: `all 0.3s ease`

**Animations:**
- Section header: `fadeUp` on scroll
- Cards: `stagger` with `staggerChildren: 0.08`

---

### 6.5 `WhyUs.tsx`

**Purpose:** Reinforce trust. Differentiate FiveOrbit from freelancers and big agencies.

**Layout:**
```
[ Label: "Why Us" ]
[ Title: "Why Businesses Choose FiveOrbit" ]

[ Left: descriptive paragraph ]   [ Right: 2×3 feature grid ]
```

On mobile: stacked vertically.

**Feature grid items:**

| Icon (Lucide)  | Title                  | Subtitle                                   |
|----------------|------------------------|--------------------------------------------|
| `Zap`          | Fast Delivery          | Sprints, MVPs, and rapid iteration         |
| `Server`       | Scalable Architecture  | Built to grow with your business           |
| `Shield`       | Secure Development     | Security-first from day one                |
| `Palette`      | Clean UI/UX            | Design that users actually enjoy           |
| `HeartHandshake`| Long-term Support     | We're with you after launch too            |
| `Code2`        | Modern Technologies    | Next.js, TypeScript, Cloudflare, and more  |

**Each item:**
```
[ ✓ Icon in primary color ]  Title
                             Subtitle in muted
```

**Animations:**
- Left paragraph: `fadeUp` with `delay: 0`
- Feature items: `stagger` with `staggerChildren: 0.1`, `delay: 0.2`

---

### 6.6 `Process.tsx`

**Purpose:** Show how FiveOrbit works, building confidence that the process is professional.

**Layout (desktop):**
```
[ Label: "How We Work" ]
[ Title: "From Idea to Deployment in Record Time" ]

Step 1 ——→ Step 2 ——→ Step 3 ——→ Step 4 ——→ Step 5 ——→ Step 6 ——→ Step 7
```

**Layout (mobile):**
```
● Discovery
│
● Planning
│
● Design
│
...
```

**Steps — Full Spec:**

| # | Step        | Icon (Lucide)    | Description                                              |
|---|-------------|------------------|----------------------------------------------------------|
| 1 | Discovery   | `Search`         | Deep dive into your goals, users, and existing systems   |
| 2 | Planning    | `FileText`       | Architecture, tech stack, timeline, and sprint planning  |
| 3 | Design      | `Figma`          | Wireframes, UI mockups, design system, stakeholder sign-off |
| 4 | Development | `Code2`          | Iterative development with weekly demos                  |
| 5 | Testing     | `CheckCircle`    | QA, performance, security, and accessibility testing     |
| 6 | Deployment  | `Rocket`         | CI/CD pipeline, staging environment, production release  |
| 7 | Support     | `HeartHandshake` | Monitoring, bug fixes, and iterative improvements        |

**Animations:**
- Each step animates in with `whileInView` when it enters the viewport
- `initial: { opacity: 0, y: 30 }` → `animate: { opacity: 1, y: 0 }`
- `stagger: 0.15` between steps
- The connecting line between steps draws in using `scaleX` animation

---

### 6.7 `Portfolio.tsx`

**Purpose:** Show past work. Initially shows a "Coming Soon" state with placeholder cards.

**Layout:**
```
[ Label: "Our Work" ]
[ Title: "Projects We're Proud Of" ]
[ Subtitle ]

[ Card 1 ]  [ Card 2 ]  [ Card 3 ]
```

**Initial "Coming Soon" state:**
- 3 placeholder cards with a shimmer skeleton effect
- Each card has a tag (`"ERP System"`, `"Assessment Platform"`, `"Timetable Generator"`) and `"Coming Soon"` overlay
- CTA text: `"We're currently documenting our case studies. Check back soon."`

**Real card anatomy (for when ready):**
```
┌─────────────────────────────────┐
│  [ Screenshot / Image ]         │
├─────────────────────────────────┤
│  Tag badge                      │
│  Project Title                  │
│  Short description              │
│  [ View Case Study → ]          │
└─────────────────────────────────┘
```

**Design:** Cards use `glass` style. Image placeholder uses a gradient background.

---

### 6.8 `Testimonials.tsx`

**Purpose:** Social proof from real clients. Shows "Coming Soon" until first clients provide quotes.

**Layout:**
```
[ Label: "Client Stories" ]
[ Title: "Trusted by Teams Across India" ]

[ Quote card ]  [ Quote card ]  [ Quote card ]
```

**Initial state:**
- A single large centered glass card with a star rating (5 stars) and copy:
  > *"We've just launched FiveOrbit and are already in conversations with our first clients. Testimonials will appear here very soon."*
- Below: `"— FiveOrbit Team"`
- CTA: `"Become Our First Client →"` → scrolls to CTA section

**Real testimonial card anatomy:**
```
★★★★★

"Quote text from client..."

[ Avatar ]  Client Name
            Role, Company
```

---

### 6.9 `CTA.tsx`

**Purpose:** Final push to convert. The last thing a visitor sees before the footer.

**Layout:**
```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│              Ready to Build Something Great?                   │
│   Let's turn your idea into a product your users will love.   │
│                                                                │
│          [ Book a Free Call → ]   [ hello@fiveorbit.tech ]    │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

**Design:**
- Large glass card that spans most of the width
- Background: subtle blue-to-purple gradient overlay
- Glowing border: `border-primary/30` with `box-shadow: 0 0 60px rgba(59,130,246,0.15)`
- Two CTAs: primary button + email link in muted

**Animations:**
- Whole card: `fadeUp` on scroll
- Glow pulses subtly: `animate={{ boxShadow: ['0 0 40px rgba(59,130,246,0.1)', '0 0 80px rgba(59,130,246,0.2)', '0 0 40px rgba(59,130,246,0.1)'] }}` loop

---

### 6.10 `Footer.tsx`

**Purpose:** Close the page. Navigation + legal + contact.

**Layout:**
```
┌──────────────────────────────────────────────────────────────┐
│  FiveOrbit                    Quick Links      Connect       │
│  Building software that       Home             hello@        │
│  helps businesses grow.       Services         fiveorbit.tech│
│                               Process          LinkedIn      │
│                               Portfolio        GitHub        │
│                               Contact                        │
├──────────────────────────────────────────────────────────────┤
│  © 2025 FiveOrbit. All rights reserved.   Privacy · Terms   │
└──────────────────────────────────────────────────────────────┘
```

**Design:**
- Top border: `border-t border-white/08`
- Background: same as page (`#050816`)
- Logo: same as Navbar — "Five**Orbit**" with gradient
- All links use `hover:text-primary transition-colors`

---

## 7. Page Assembly

`app/page.tsx` imports and renders all sections in order:

```tsx
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustedBy from '@/components/TrustedBy'
import Services from '@/components/Services'
import WhyUs from '@/components/WhyUs'
import Process from '@/components/Process'
import Portfolio from '@/components/Portfolio'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustedBy />
      <Services id="services" />
      <WhyUs />
      <Process id="process" />
      <Portfolio id="portfolio" />
      <Testimonials />
      <CTA id="contact" />
      <Footer />
    </main>
  )
}
```

Each section (except Navbar and Footer) is wrapped in a container with:
- `max-width: 1200px`
- `margin: 0 auto`
- `padding: 0 1.5rem`
- Section vertical padding: `py-24` (96px)

---

## 8. Animation System

### Shared Variants — `lib/animations.ts`

```ts
import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

export const cardHover = {
  rest: { scale: 1, borderColor: 'rgba(255,255,255,0.08)' },
  hover: { scale: 1.02, borderColor: 'rgba(59,130,246,0.5)', y: -4 },
}

export const blobFloat: Variants = {
  animate: {
    x: [0, 30, -20, 0],
    y: [0, -20, 20, 0],
    scale: [1, 1.1, 0.9, 1],
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
  },
}
```

### Usage Pattern

All scroll-reveal animations use `whileInView` with `viewport={{ once: true, margin: "-100px" }}` so they trigger once and don't replay on scroll up.

```tsx
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
>
  ...
</motion.div>
```

### Reduced Motion Support

Wrap all animations with a `useReducedMotion()` check:

```tsx
const shouldReduceMotion = useReducedMotion()
const animationVariants = shouldReduceMotion ? {} : fadeUp
```

---

## 9. SEO & Metadata

### Root Layout Metadata — `app/layout.tsx`

```ts
export const metadata: Metadata = {
  metadataBase: new URL('https://fiveorbit.tech'),
  title: {
    default: 'FiveOrbit | Software Development & AI Solutions',
    template: '%s | FiveOrbit',
  },
  description: 'FiveOrbit builds custom web applications, ERP systems, AI-powered software, automation tools, and scalable digital solutions for businesses.',
  keywords: [
    'software development',
    'ERP systems',
    'CRM development',
    'AI integration',
    'web applications',
    'automation',
    'custom software India',
    'B2B SaaS',
  ],
  authors: [{ name: 'FiveOrbit', url: 'https://fiveorbit.tech' }],
  creator: 'FiveOrbit',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://fiveorbit.tech',
    siteName: 'FiveOrbit',
    title: 'FiveOrbit | Software Development & AI Solutions',
    description: 'FiveOrbit builds custom web applications, ERP systems, AI-powered software, automation tools, and scalable digital solutions for businesses.',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'FiveOrbit — Software Development & AI Solutions',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FiveOrbit | Software Development & AI Solutions',
    description: 'Custom web apps, ERP, CRM, AI integrations, and automation for modern businesses.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}
```

### Sitemap — `app/sitemap.ts`

```ts
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://fiveorbit.tech',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

### Robots — `app/robots.ts`

```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://fiveorbit.tech/sitemap.xml',
  }
}
```

### JSON-LD Structured Data

Add to `app/layout.tsx` in a `<script>` tag:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "FiveOrbit",
  "url": "https://fiveorbit.tech",
  "description": "Software development company specializing in web applications, ERP, CRM, AI integrations, and automation.",
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "hello@fiveorbit.tech",
    "contactType": "customer service"
  },
  "sameAs": [
    "https://linkedin.com/company/fiveorbit",
    "https://github.com/fiveorbit"
  ]
}
```

---

## 10. Performance Strategy

### Images
- Use `next/image` for all images (`<Image>` component)
- Provide `width` and `height` to prevent CLS
- Use `priority` prop for hero image (LCP element)
- All images served as WebP

### Fonts
- Load via `next/font/google` (zero layout shift, preloaded)
- `display: 'swap'` to prevent FOIT

### JavaScript
- Framer Motion is tree-shaken — only used variants are bundled
- Lucide React is tree-shaken — import icons individually
- No large third-party scripts (analytics is a 1kb beacon)

### CSS
- Tailwind purges all unused classes in production
- No CSS-in-JS runtime

### Core Web Vitals Targets

| Metric | Target | Strategy                               |
|--------|--------|----------------------------------------|
| LCP    | < 2.5s | Priority image, preloaded fonts        |
| CLS    | < 0.1  | Fixed dimensions on all images         |
| INP    | < 200ms| No heavy JS on main thread             |
| FCP    | < 1.8s | Static HTML, minimal blocking resources|

---

## 11. Deployment — Cloudflare Pages

### One-time Setup

1. Push the repository to GitHub (e.g., `github.com/fiveorbit/fiveorbit-website`)
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
3. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
4. Select the `fiveorbit-website` repository
5. Set build configuration:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node.js version:** 20
6. Click **Save and Deploy**

### Environment Variables (Cloudflare Pages Settings)

```
NODE_VERSION = 20
NEXT_PUBLIC_SITE_URL = https://fiveorbit.tech
```

### Custom Domain

1. In Cloudflare Pages project → **Custom Domains** → **Set up a custom domain**
2. Enter `fiveorbit.tech`
3. Since domain is already on Cloudflare DNS, the CNAME is added automatically
4. SSL is provisioned automatically

### Automatic Deployments

Every `git push` to `main` triggers a new deployment. Preview deployments are created for PRs automatically. No manual steps needed after initial setup.

### Cloudflare Analytics

Add to `app/layout.tsx` inside `<head>`:

```html
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' 
  data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```

Get the token from **Cloudflare Dashboard → Analytics → Add site**.

---

## 12. QA Checklist

### Functionality
- [ ] All nav links scroll smoothly to correct sections
- [ ] "Book a Call" and "Book Free Consultation" buttons link to correct destination (Calendly or mailto)
- [ ] Email link in Footer opens mail client
- [ ] LinkedIn and GitHub links open in new tab
- [ ] Mobile menu opens and closes correctly

### Responsiveness
- [ ] 375px (iPhone SE) — no horizontal scroll, text readable
- [ ] 390px (iPhone 14) — looks good
- [ ] 768px (iPad) — 2-column grids where applicable
- [ ] 1024px (iPad Pro) — full desktop layout
- [ ] 1280px (laptop) — looks great
- [ ] 1920px (large monitor) — max-width container keeps content centered

### Performance (Lighthouse)
- [ ] Performance score ≥ 90
- [ ] Accessibility score ≥ 95
- [ ] Best Practices score = 100
- [ ] SEO score = 100

### SEO
- [ ] Page title is correct in browser tab
- [ ] Meta description appears in View Source
- [ ] OG image visible at `fiveorbit.tech/og-image.png`
- [ ] Open Graph preview works on [opengraph.xyz](https://opengraph.xyz)
- [ ] Twitter card works on [cards-dev.twitter.com](https://cards-dev.twitter.com/validator)
- [ ] `sitemap.xml` is accessible at `fiveorbit.tech/sitemap.xml`
- [ ] `robots.txt` is accessible at `fiveorbit.tech/robots.txt`
- [ ] Structured data validates at [search.google.com/test/rich-results](https://search.google.com/test/rich-results)

### Accessibility
- [ ] All images have `alt` text
- [ ] Color contrast ratios pass WCAG AA
- [ ] Keyboard navigation works through all interactive elements
- [ ] Focus states are visible
- [ ] Animations respect `prefers-reduced-motion`

### Cross-browser
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest, macOS + iOS)
- [ ] Edge (latest)

---

## 13. Future Roadmap

### Phase 2 — Contact & Blog (Month 1–2)

- `app/contact/page.tsx` — Contact form with Resend API via Cloudflare Worker
- `app/blog/page.tsx` — Blog index with MDX support
- `app/blog/[slug]/page.tsx` — Individual blog posts
- Switch from static export to `@cloudflare/next-on-pages` for SSR support

### Phase 3 — Case Studies & Portfolio (Month 2–3)

- `app/portfolio/page.tsx` — Portfolio with real screenshots
- `app/portfolio/[slug]/page.tsx` — Full case study pages
- Real client testimonials in `Testimonials.tsx`
- Client logos in `TrustedBy.tsx`

### Phase 4 — Services & About (Month 3–4)

- `app/about/page.tsx` — Team, mission, story
- `app/services/[slug]/page.tsx` — Individual service detail pages (for long-tail SEO)
- `app/pricing/page.tsx` — Pricing tiers or "Get a Quote" flow

### Phase 5 — Ecosystem Subdomains

| Subdomain                | Purpose                     |
|--------------------------|-----------------------------|
| `app.fiveorbit.tech`     | Client portal / dashboard   |
| `blog.fiveorbit.tech`    | Moved blog (optional)       |
| `status.fiveorbit.tech`  | Uptime status page          |
| `docs.fiveorbit.tech`    | Product documentation       |

---

## 14. Completion Checklist

### Phase 0 — Setup
- [ ] `create-next-app` scaffold complete
- [ ] Dependencies installed (`framer-motion`, `lucide-react`, `lenis`)
- [ ] Tailwind config updated with FiveOrbit tokens
- [ ] `globals.css` written with CSS variables and utilities
- [ ] `next.config.ts` configured for static export

### Phase 1 — Design System
- [ ] Color variables defined and working
- [ ] Fonts (Space Grotesk + Inter) loading correctly
- [ ] `glass`, `gradient-text`, `glow-blue` utilities tested
- [ ] `lib/animations.ts` written

### Phase 2 — Components
- [ ] `Navbar.tsx` — built, scroll behavior working, mobile menu working
- [ ] `Hero.tsx` — built, blobs animating, copy in place
- [ ] `TrustedBy.tsx` — built, marquee running smoothly
- [ ] `Services.tsx` — built, all 6 cards, hover effects working
- [ ] `WhyUs.tsx` — built, 6 feature items, layout responsive
- [ ] `Process.tsx` — built, timeline responsive (vertical mobile, horizontal desktop)
- [ ] `Portfolio.tsx` — built, coming soon state with shimmer
- [ ] `Testimonials.tsx` — built, coming soon state styled
- [ ] `CTA.tsx` — built, glow pulse animation working
- [ ] `Footer.tsx` — built, all links in place

### Phase 3 — Assembly & SEO
- [ ] `app/page.tsx` assembles all sections correctly
- [ ] `app/layout.tsx` has full metadata
- [ ] `app/sitemap.ts` working — accessible at `/sitemap.xml`
- [ ] `app/robots.ts` working — accessible at `/robots.txt`
- [ ] JSON-LD structured data added
- [ ] OG image created (`1200×630`, PNG)
- [ ] Favicon set (`ico`, `16×16`, `32×32`, `apple-touch-icon`)

### Phase 4 — QA
- [ ] All QA checklist items above passing
- [ ] Lighthouse scores acceptable

### Phase 5 — Deployment
- [ ] Repository pushed to GitHub
- [ ] Cloudflare Pages project created and linked
- [ ] Custom domain `fiveorbit.tech` connected
- [ ] SSL active and working
- [ ] Cloudflare Analytics token added

---

*This document is the single source of truth for the FiveOrbit website build. Update it as decisions are made and components are completed.*
