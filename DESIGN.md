# Design Brief

## Direction

Modern Immersive — A dark, spacious music streaming app with bold typography and a vibrant emerald accent that makes music discovery feel premium and editorial.

## Tone

Refined, forward-looking, minimal distractions — music-focused interface inspired by Spotify's editorial sensibility with contemporary depth and visual clarity.

## Differentiation

Vibrant emerald accent (H: 140°, L: 0.62) on deep charcoal creates visual richness without noise. Generous spacing and clear type hierarchy ensure the music library feels editorial, not cluttered.

## Color Palette

| Token          | OKLCH           | Role                        |
| -------------- | --------------- | --------------------------- |
| background     | 0.15 0.02 260   | Deep charcoal base          |
| foreground     | 0.95 0.01 260   | Primary text                |
| card           | 0.18 0.025 260  | Elevated surface            |
| primary        | 0.62 0.22 140   | Vibrant emerald accent      |
| secondary      | 0.7 0.16 60     | Warm amber secondary CTA    |
| accent         | 0.62 0.22 140   | Interactive highlights      |
| muted          | 0.22 0.025 260  | Disabled/secondary state    |
| destructive    | 0.55 0.2 25     | Delete/warning actions      |

## Typography

- Display: Space Grotesk — Modern, geometric, music-tech forward. Headings, hero text.
- Body: DM Sans — Clean, geometric, readable. UI labels, body text, metadata.
- Scale: hero `text-5xl md:text-7xl`, h2 `text-3xl md:text-4xl`, h3 `text-2xl`, label `text-sm uppercase tracking-widest`

## Elevation & Depth

Subtle layered depth: card surfaces elevated with 6px rounded corners, minimal shadows (0.15px opacity on dark bg), focus rings using emerald accent.

## Structural Zones

| Zone      | Background     | Border                | Notes                                    |
| --------- | -------------- | --------------------- | ---------------------------------------- |
| Sidebar   | card (0.18)    | subtle border, dark   | Home/Search/Library links, playlist list |
| Content   | background     | —                     | Song grid, alternating card sections    |
| Player    | card elevated  | top border, emerald   | Persistent playback controls, progress  |

## Spacing & Rhythm

6px base rhythm: generous gaps between sections (24-32px), compact internal padding (12-16px), maintains breathing room for focus on music content.

## Component Patterns

- Buttons: `bg-primary` with `rounded-sm`, hover darkens with `opacity-90`, no shadow.
- Cards: `bg-card`, `rounded-md`, `shadow-subtle`, hover `shadow-elevated`.
- Badges: Emerald text on dark muted bg, `rounded-sm`, uppercase label.

## Motion

- Entrance: Cards fade-in + slide-up on load, 300ms ease-out timing.
- Hover: Buttons/cards transition opacity + shadow, 200ms smooth.
- Decorative: Pulsing play button indicator, fade on track transitions.

## Constraints

- No multi-color gradients; use solid emerald or warm amber exclusively.
- All shadows use dark overlay (rgba 0,0,0 opacity), no color-tinted shadows.
- Type hierarchy maintained: bold weight on headings only, regular on body.

## Signature Detail

Vibrant emerald accent on dark charcoal base creates a distinctive music tech aesthetic: refined but confident, editorial but not cold.
