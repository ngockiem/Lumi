---
name: "Lumi —"
description: "All tokens are contrast-verified for light mode:"
title: Lumi — Boutique Women's Wellness & Yoga
colors:
  primary: "#115347"
  on-primary: "#FFFFFF"
  primary-container: "#2F6B5E"
  on-primary-container: "#ACE9D8"
  secondary: "#9A442D"
  on-secondary: "#FFFFFF"
  secondary-container: "#FC9174"
  on-secondary-container: "#742814"
  tertiary: "#6F3B2F"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#8B5245"
  on-tertiary-container: "#FFD3C9"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#F8FAF9"
  on-background: "#191C1C"
  surface: "#F8FAF9"
  surface-dim: "#D8DADA"
  surface-bright: "#F8FAF9"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F2F4F3"
  surface-container: "#ECEEED"
  surface-container-high: "#E6E9E8"
  surface-container-highest: "#E1E3E2"
  on-surface: "#191C1C"
  surface-variant: "#DBE5E0"
  on-surface-variant: "#404946"
  outline: "#707976"
  outline-variant: "#BFC9C4"
  inverse-surface: "#2E3131"
  inverse-on-surface: "#EFF1F0"
  inverse-primary: "#96D2C2"
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 60px
    fontWeight: 600
    lineHeight: 64px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 48px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
  title-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  title-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 24px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
rounded:
  sm: 12px
  md: 20px
  lg: 32px
  pebble: 40px
  full: 9999px
motion:
  state-change:
    duration: 220ms
    timingFunction: ease-out
  float-breath:
    duration: 6000ms
    timingFunction: ease-in-out
---
# Lumi — Design System Specification

## 1. Visual Philosophy & Tone
**Lumi** (`yoga - aerobics - fitness`) is an intimate, women-only boutique movement studio in Vietnam with 2 young female instructors, 3 dedicated discipline rooms, and small-group courses.
- **Mood:** Airy, youthful, fluid, soft, and rule-breaking — like morning light filtering through eucalyptus leaves into a quiet sunlit studio.
- **Anti-Grid Principle:** Never trap content inside rigid 12-column boxed card grids. Use freeform asymmetric splits (58/42, 62/38), overlapping frameless 2D illustrations, soft organic tinted washes, curved SVG wave transitions, and generous negative space.
- **2D Illustration Art Direction:** Youthful, cohesive flat-editorial 2D vector/gouache illustrations in Mist Eucalyptus (`#2F6B5E`), Soft Peach (`#E07A5F` / `#FC9174`), and Mint (`#96D2C2`) on `#F8FAF9` / `#DBE5E0` grounds.

## 2. Color Palette (Mist Eucalyptus & Soft Peach)
All tokens are contrast-verified for light mode:
- `primary`: `#115347` on `on-primary`: `#FFFFFF`
- `primary-container`: `#2F6B5E` on `on-primary-container`: `#ACE9D8`
- `secondary`: `#9A442D` on `on-secondary`: `#FFFFFF`
- `secondary-container`: `#FC9174` on `on-secondary-container`: `#742814`
- `surface`: `#F8FAF9` (`surface-variant`: `#DBE5E0`, `on-surface`: `#191C1C`, `on-surface-variant`: `#404946`)

## 3. Typography
- **Display & Headline:** `Cormorant Garamond` (serif) — soft, graceful editorial curves with italic accents.
- **Body & UI:** `Be Vietnam Pro` (sans-serif) — clean, friendly, native Vietnamese diacritic legibility.
- **Mono:** `Spline Sans Mono` (monospace) — tabular numerals for class times, room dimensions, and pricing.

## 4. Layout & Spacing
- Freeform asymmetric flows (`58/42`, `62/38`), horizontal strips, overlapping organic layers, zero 12-column card grids.

## 5. Component Kit
- Pill buttons (`9999px`), frameless organic vignette blocks, pill tabs, soft hairline inputs, and editorial typography.

## 6. Shapes
- Pill buttons (`9999px`), organic asymmetrical blobs, soft pebbles (`40px`), and full-bleed SVG wave dividers.

## 7. Motion & Micro-interaction
- Gentle breathing float (`6000ms ease-in-out`) on 2D illustrations, smooth scroll-triggered reveals (`.aos-enabled` activated on first scroll so initial load is 100% visible).
