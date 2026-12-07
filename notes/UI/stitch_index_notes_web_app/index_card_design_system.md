---
name: "Index Card"
description: "A calm, tactile desktop web notes design system with an 'Index Card' light theme and optional 'Lamplight' dark theme, pairing Newsreader editorial titles with Instrument Sans UI clarity."
---

## Overview

**Index Card** is a quiet, focused design system built for a desktop web notes application. It draws from physical index cards and archival stationery: crisp 1px borders instead of heavy drop shadows, generous whitespace, and a warm-meets-cool paper-and-ink palette. **Newsreader** lends editorial warmth to page titles and headings, while **Instrument Sans** keeps form labels, buttons, helper copy, and metadata sharp and scannable.

For authentication and fallback views, the interface strips away all sidebar and navigation chrome, centering a single 400px card or focused message on the `#F4F6FA` app canvas.

## Colors

The primary **Index Card** light theme pairs a cool paper canvas (`#F4F6FA`) with pure white card surfaces (`#FFFFFF`), crisp `#D8DEE9` 1px borders, deep slate-ink text (`#1A2133`), and an authoritative cobalt primary accent (`#3249D6`). Pin and secondary highlights use warm amber (`#E5A91A` / `#7A5200`).

The optional **Lamplight** dark theme shifts to deep midnight navy surfaces (`#121827` canvas, `#1A2236` cards) with soft periwinkle primary accents (`#9AAAFF`) and warm gold pins (`#F2B84B`), avoiding pure black to prevent text halation.

Modal scrims use `rgba(26,33,51,0.45)` in light mode and `rgba(5,8,16,0.65)` in dark mode.

```yaml
colors:
  cat-indigo: "#3249D6"
  cat-teal: "#1B7F86"
  cat-plum: "#8A3A9C"
  cat-rust: "#B4532A"
  cat-olive: "#5E7A1E"
  cat-slate: "#4B5A78"
  light:
    canvas: "#F4F6FA"
    surface-inset: "#E9EDF4"
    surface: "#FFFFFF"
    surface-raised: "#FFFFFF"
    on-surface: "#1A2133"
    on-surface-muted: "#5A6479"
    primary: "#3249D6"
    primary-hover: "#2639B3"
    on-primary: "#FFFFFF"
    secondary: "#E5A91A"
    amber-text: "#7A5200"
    border: "#D8DEE9"
    border-strong: "#B5BFD1"
    success: "#1E7F54"
    success-bg: "#E3F4EB"
    warning: "#A86400"
    warning-bg: "#FBEFD9"
    error: "#C23A3A"
    error-bg: "#FBE7E7"
    focus-ring: "#3249D6"
  dark:
    canvas: "#121827"
    surface-inset: "#0D1220"
    surface: "#1A2236"
    surface-raised: "#222C45"
    on-surface: "#E8ECF6"
    on-surface-muted: "#98A2B8"
    primary: "#9AAAFF"
    primary-hover: "#B3BFFF"
    on-primary: "#121827"
    secondary: "#F2B84B"
    amber-text: "#F2B84B"
    border: "#2B3550"
    border-strong: "#40507A"
    success: "#4CC38A"
    success-bg: "#16352A"
    warning: "#F2A93B"
    warning-bg: "#3A2C12"
    error: "#F27878"
    error-bg: "#3D1D24"
    focus-ring: "#9AAAFF"
```

## Typography

**Newsreader** is reserved for writing and page titles (`headline-lg`, `headline-md`), bringing literary poise without sacrificing screen legibility. **Instrument Sans** handles all UI body copy, form labels, buttons, helper text, error banners, and captions.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 68px
    letterSpacing: -0.025em
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.02em
  section-title:
    fontFamily: "Newsreader"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.02em
  section-title-mobile:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.02em
  note-title:
    fontFamily: "Newsreader"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.015em
  title-md:
    fontFamily: "Newsreader"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.01em
  note-body:
    fontFamily: "Newsreader"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 30px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
```

## Layout & Spacing

Authentication and fallback screens use a centered single-column layout on the `#F4F6FA` app canvas with no sidebar or app navigation. On desktop, the authentication card is fixed at `400px` wide; on mobile viewports, it spans full width with `16px` horizontal padding.

All spacing adheres strictly to the 8-step scale: `4, 8, 12, 16, 24, 32, 48, 64px`.

```yaml
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-6: 24px
  space-8: 32px
  space-12: 48px
  space-16: 64px
```

## Elevation & Depth

Cards, inputs, and raised surfaces rely on crisp **1px solid borders** (`#D8DEE9` default, `#B5BFD1` strong/hover) rather than drop shadows. Depth is communicated through subtle tonal separation between the `#F4F6FA` canvas and `#FFFFFF` card surfaces.

Focus states use a **2px focus ring** (`#3249D6` in light mode, `#9AAAFF` in dark mode) with a **2px offset** (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-focus-ring focus-visible:ring-offset-2`).

## Shapes

Corner radii are disciplined and functional: `8px` for controls (buttons, inputs, banners), `10px` for cards, `16px` for modals, and `9999px` (pill) for chips and avatars.

```yaml
rounded:
  DEFAULT: 8px
  card: 10px
  modal: 16px
  sheet: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button hovers, border transitions, and focus rings respond within `120ms`. The OAuth loading spinner rotates smoothly at a restrained pace, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, direct, and unhurried. Plain-spoken copy without marketing fluff.
- **Capitalisation:** Sentence case across headings, labels, buttons, and helper text.
- **Action labels:** Concise and specific (`Continue`, `Continue with Google`, `Continue with GitHub`, `Go to sign in`).
- **Errors & loading:** Explain what happened and what to do next in plain language (e.g., *"That email and password don't match. If you signed up with Google or GitHub, use that button instead."*). Loading states use a present participle with an ellipsis (`Continuing…`, `Signing you in…`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Loading** → `@components/loading.html` — `loading-linear`, `loading-linear-2`, `loading-circular`, `loading-circular-2`, `loading-meter`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use 1px borders (`border-light-border`) on cards and inputs instead of box shadows.
- **Do** use 2px focus rings with 2px offset on all interactive controls.
- **Do** keep authentication and fallback screens free of sidebars, top navigation bars, or bottom navigation.
- **Don't** use drop shadows on cards (`shadow-md`, `shadow-lg`).
- **Don't** use arbitrary hex colors or generic Tailwind font/color classes.
