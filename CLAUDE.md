# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

This directory contains a single React component file (`ABRIL-COPACOL`) that renders an interactive slide deck presentation for **COPACOL Distribuciones Ferreteras — Estrategia Integral Canal Digital 2026** (April 2026).

The file has no extension but is a valid JSX/React component intended to be rendered as a Claude artifact or pasted into a React sandbox (e.g., CodeSandbox, StackBlitz, or a Claude artifact runner).

## File structure

The component is self-contained in one file with this internal structure:

- **`COLORS`** — centralized design token object (dark navy palette with orange primary `#E8792F`)
- **`slides`** — ordered array defining the slide navigation (id + label)
- **Shared UI primitives**: `AnimatedNumber`, `FadeIn`, `FlowArrow`, `FlowStep`, `PillarCard`, `DataRow`, `TableBlock`, `Badge`
- **Slide components** (one per section): `CoverSlide`, `ResumenSlide`, `Pilar1Slide`, `Pilar2Slide`, `Pilar3Slide`, `Pilar4Slide`, `CronogramaSlide`, `MetaSlide`
- **Root component** at the bottom — renders a fixed sidebar nav with ← → controls and a `key`-reset content area for per-slide fade-in animations

## Slide sections

| id | Label | Content |
|----|-------|---------|
| cover | Inicio | Title slide |
| resumen | Resumen | Executive summary |
| pilar1 | Eventos | Events pillar |
| pilar2 | Podcast | Podcast pillar |
| pilar3 | E-commerce | E-commerce pillar |
| pilar4 | TDP + IA | TDP + AI pillar |
| cronograma | Cronograma | Timeline / schedule |
| meta | Meta | Goals / KPIs |

## Design conventions

- All colors reference the `COLORS` object — never use raw hex values inline
- All new slide content should be wrapped in `FadeIn` with staggered `delay` props (increments of ~200ms)
- Cards follow the `PillarCard` pattern; tabular data uses `TableBlock`; key metrics use `DataRow`
- Locale for number formatting is `'es-CO'` (Colombian Spanish)
- The component uses inline styles only — no CSS files, no Tailwind, no CSS modules
