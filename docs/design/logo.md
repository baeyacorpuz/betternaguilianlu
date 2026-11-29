# Better Naguilian Logo

The logo is the **community emblem**: the Philippine sun rising behind the foothills of Naguilian, with the river winding down to a truss bridge. It follows the community-built LGU portals (BetterGov.PH, BetterLB), which pair a local scene and the flag's sun with the portal's name. It replaces the v6 logo (municipal outline, burnay jar and river band), whose masters stay in [`logo/`](logo/) for reference.

## Elements

- **Philippine sun.** A disc with 8 primary rays, each a long ray flanked by two shorter ones, after the sun on the flag.
- **Foothills.** Two layers of rolling hills, with the sun rising behind them.
- **River.** It winds down from the horizon and widens towards the viewer.
- **Truss bridge.** A red Warren-truss bridge across the river. It is generic, not a drawing of a specific Naguilian bridge.
- **Ring (badge only).** "BETTER NAGUILIAN" on top and "LA UNION" below, with two gold stars between them. The lettering is Atkinson Hyperlegible Bold (SIL OFL), converted to outlines, so the files need no font.

## Versions

| Version | Use | File |
| --- | --- | --- |
| Ringless emblem | Wide spaces and print, where the ring would be too small or too busy | [`emblem-ringless.svg`](logo/emblem/emblem-ringless.svg) |
| Badge | **The site logo**: header, footer and welcome dialog (`public/emblem-badge.svg`); also print, social avatars and stickers | [`emblem-badge.svg`](logo/emblem/emblem-badge.svg) |
| App icon | Full-bleed square with no text. The OS rounds the corners; the sun, river and bridge sit inside the central 80% circle, so it also works as a maskable PWA icon | [`app-icon.svg`](logo/emblem/app-icon.svg) |
| Favicon | Small sizes (16–48px): sun, hill and river on green, no bridge | [`favicon.svg`](logo/emblem/favicon.svg) |

## Colours

The emblem keeps its own colours in light mode, dark mode and on brand surfaces. It is never recoloured to one colour.

| Part | Colour |
| --- | --- |
| Foreground banks, badge ring | `#0F492E` (the light-mode primary) |
| Front hills | `#2E7D4F` |
| Back hills | `#7DB88F` |
| Sun, stars, inner ring | `#F2C21B` |
| River | `#3B82C4` |
| Bridge | `#C62D2D` |
| Sky (badge, app icon) | `#F4F8F2` |

These are artwork colours, not UI tokens: don't use them for components. The lockup text beside the emblem uses semantic text utilities.

## Not a seal

To keep the emblem from being read as the municipal seal, it has no "Municipality of" text, no founding year, no motto banner and no shield. It is **not derived from the official municipal seal**. Do not use it as a substitute for the seal in official documents. Where there is room, set the descriptor "Community portal for the Municipality of Naguilian, La Union" next to it.

## Component

[`src/components/site/logo.tsx`](../../src/components/site/logo.tsx) exports `Logo`, which renders `public/emblem-badge.svg` as an image:

- `variant="mark"` (default) renders the emblem only (welcome dialog).
- `variant="full"` renders the emblem with the name and short descriptor from `brand` in `src/data/site.ts` (header, footer). In the header, `collapse` wraps the name onto two lines and hides the descriptor below `sm`, so the lockup fits beside the header controls on a 320px screen. Set the text colour with a semantic text utility: `text-primary` on page surfaces, `text-brand-foreground` on brand surfaces.
- The logo is decorative (`aria-hidden`, `alt=""`). The link around it must carry the accessible name, for example "Better Naguilian, home".
- Size with a height class: `h-11` in the header, `h-14` in the footer, `h-12`/`sm:h-14` in the welcome dialog. The badge is square, so the width follows. Below about 40px the ring lettering can't be read, so use the favicon there instead.

## Favicon and app icons

- **Favicon.** `public/favicon.svg`, with `public/favicon-32.png` as the raster fallback (`index.html`).
- **Apple touch icon.** `public/apple-touch-icon.png` (180px, `index.html`).
- **PWA icons.** `public/pwa-192.png` and `public/pwa-512.png`, exported from `app-icon.svg` (`vite.config.ts` manifest, `any` and `maskable`).
- At 40–60px the bridge reads as a red bar rather than a lattice. Below 48px use the favicon.

## Files

| File | Use |
| --- | --- |
| `docs/design/logo/emblem/emblem-ringless.svg` | Ringless master |
| `docs/design/logo/emblem/emblem-badge.svg` | Badge master; copied to `public/emblem-badge.svg` |
| `docs/design/logo/emblem/app-icon.svg` | App icon master |
| `docs/design/logo/emblem/favicon.svg` | Favicon master; copied to `public/favicon.svg` |
| `docs/design/logo/emblem/png/` | Exports: app store (1024), PWA (192, 512, maskable 512), apple-touch-icon (180), favicons (16, 32, 48) |
| `src/components/site/logo.tsx` | The `Logo` component used in the header, footer and welcome dialog |
| `docs/design/logo/logo-*.svg` | v6 masters (outline, jar, river band), kept for reference only |

## Data credit (v6)

The v6 outline was derived from published boundary data. It is not an official map or seal.

> Municipal boundary: NAMRIA and PSA, via OCHA COD-AB (CC BY-IGO 3.0), using the faeldon/philippines-psgc-shapefiles release, https://data.humdata.org/dataset/cod-ab-phl; simplified by Better Naguilian volunteers.
