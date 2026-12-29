# 1333 Covenant Reference Layouts (Blueprints Only)

These files are real Remotion v4 layout examples copied from the **1333 Covenant**
`social_promo` project so you (or your AI assistant) can see how more advanced reels are
structured and borrow ideas.

> **Important:** Private brand images, screenshots, and custom fonts were **intentionally
> left out** of this folder. These files are **blueprints for reading and adapting** — they
> are not wired into `src/Root.tsx` and should not be imported directly into `src/`.

## What's Included

| File | Pattern It Demonstrates |
| --- | --- |
| `theme.ts` | Central brand color palette and `SAFE_ZONES` constants for 9:16 video |
| `components/Backdrop.tsx` | Animated artwork veil, radial gradient, blueprint grid, scanlines, top HUD header, and progress bar |
| `components/KineticTitle.tsx` | Staggered spring-animated headline lines + accent kicker badge + subline card |
| `components/DeviceFrame.tsx` | Layered desktop browser mockup + overlapping floating phone mockup + chip badges |
| `components/EndSlate.tsx` | 2x2 grid card layout + bold call-to-action banner |
| `compositions/MasterHypeReel.tsx` | Full 36-second 9:16 showcase chaining 11 scenes with `<Series>` |
| `compositions/SquareRetroMaster.tsx` | Full 36-second 1:1 retro-desktop-window showcase chaining 11 scenes |

## How to Borrow a Layout

Open your AI assistant in the starter kit folder and ask:

> Look at `examples/1333-reference/components/DeviceFrame.tsx`. Adapt that layered
> desktop + phone frame idea into `src/components/` using my `THEME` colors from
> `src/videoConfig.ts` and my own screenshots inside `public/media/`.
