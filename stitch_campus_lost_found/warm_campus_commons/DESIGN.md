---
name: Warm Campus Commons
colors:
  surface: '#fff8f4'
  surface-dim: '#e7d8c7'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e4'
  surface-container: '#fbebda'
  surface-container-high: '#f5e6d5'
  surface-container-highest: '#efe0cf'
  on-surface: '#221a10'
  on-surface-variant: '#554246'
  inverse-surface: '#382f24'
  inverse-on-surface: '#feeedd'
  outline: '#877276'
  outline-variant: '#dac0c5'
  surface-tint: '#9f3b5c'
  primary: '#8b2c4d'
  on-primary: '#ffffff'
  primary-container: '#aa4465'
  on-primary-container: '#ffdfe5'
  inverse-primary: '#ffb1c4'
  secondary: '#845330'
  on-secondary: '#ffffff'
  secondary-container: '#fdbb90'
  on-secondary-container: '#784927'
  tertiary: '#6a5e36'
  on-tertiary: '#ffffff'
  tertiary-container: '#baab7c'
  on-tertiary-container: '#493f1a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9e1'
  primary-fixed-dim: '#ffb1c4'
  on-primary-fixed: '#3f001a'
  on-primary-fixed-variant: '#802345'
  secondary-fixed: '#ffdcc6'
  secondary-fixed-dim: '#fab88d'
  on-secondary-fixed: '#311300'
  on-secondary-fixed-variant: '#683c1b'
  tertiary-fixed: '#f3e2af'
  tertiary-fixed-dim: '#d6c695'
  on-tertiary-fixed: '#231b00'
  on-tertiary-fixed-variant: '#514621'
  background: '#fff8f4'
  on-background: '#221a10'
  surface-variant: '#efe0cf'
typography:
  headline-xl:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-xl-mobile:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
  headline-md:
    fontFamily: Newsreader
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
  headline-sm:
    fontFamily: Newsreader
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2.5rem
  margin-mobile: 1.25rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 2rem
  space-xl: 3rem
---

## Brand & Style

This design system is tailored for an institutional yet human collegiate environment: a digital lost-and-found commons that trades frantic bureaucracy for reassurance, clarity, and warmth.

### Brand Personality & Tone
- **Reassuring & Empathetic:** Losing an essential item (keys, laptop, student ID) induces stress; the visual environment must lower cognitive load through gentle tones, balanced whitespace, and unmistakable status signifiers.
- **Collegiate Editorial:** Marries the warmth of traditional university library spaces (warm woods, paper stocks, rich berry inks) with precise, modern digital clarity.
- **Trustworthy & Communal:** Encourages collective care and civic responsibility among students, staff, and faculty.

### Design Movement & Aesthetic
- **Warm Editorial Minimal:** Rooted in structured, organic minimalism with high-legibility typography, soft earthen backgrounds, and crisp text hierarchy.
- **Paper & Tactility:** Avoids sterile stark-white surfaces in favor of warm, oatmeal-tinted planes (`#EDF0DA`), butter-soft highlight containers (`#F0DFAD`), and deep berry accents (`#AA4465`) that evoke natural pigments and printed campus bulletins.
- **Strictly Grounded Palette:** Eliminates cold tech blues, synthetic purples, and artificial neons to maintain organic institutional authenticity.

## Colors

The palette draws inspiration from collegiate reading rooms, archival paper, and natural wax seals. Contrast ratios strictly adhere to WCAG AAA standards for body and interface copy.

### Palette Roles
- **Primary (`#AA4465` — Berry Crush):** Reserved for high-urgency and key interactive targets: primary action buttons, active navigation markers, key hyperlinks, and the signature "Lost" status indicator.
- **Secondary (`#8F5C38` — Toffee Brown):** The anchor for textual authority and positive resolutions. Used for primary headlines, body text, primary iconography, and the "Found" resolution badge.
- **Tertiary (`#F0DFAD` — Vanilla Custard):** A soft, tactile surface accent applied to selected cards, contextual callouts, filter chips in active states, and badge backgrounds.
- **Neutral (`#A89B8C` — Khaki Beige):** Provides architectural structure via structural borders, divider lines, secondary surfaces, and inactive states.
- **Canvas Base (`#EDF0DA` — Beige):** The universal root backdrop, establishing an unbleached paper tone that prevents eye fatigue.

### Contextual Status Application
- **"Lost" Badge:** `#AA4465` (Berry Crush) fill with white text, or pale berry background with `#AA4465` border and text.
- **"Found" Badge:** `#8F5C38` (Toffee Brown) fill with `#F0DFAD` or white text, offering an earthy, resolved, grounded feel that stands distinct from standard tech-green conventions without sacrificing semantic contrast.

## Typography

Typography establishes an intentional dialogue between academic literary tradition and contemporary digital utility.

### Type Pairings & Editorial Hierarchy
- **Headings (Newsreader):** A sophisticated, optical-sized serif that introduces editorial weight, warmth, and dignity to lost listings and campus building headers. It softens emergency anxiety with humanistic character.
- **Body & Labels (Plus Jakarta Sans):** A geometric, approachable sans-serif with wide apertures and clean proportions. It balances the literary character of the headings with exceptional legibility across dense metadata, timestamps, and input states.

### Scaling & Rules
- Headings scale dynamically between desktop and phone breakpoints to eliminate awkward line wrapping on item titles.
- All body text enforces a minimum 1.5 line-height ratio (`16px/24px`) to preserve readability against warm tinted backgrounds.
- Metadata labels and badges leverage uppercase or semi-bold styling with subtle letter-spacing (`0.02em - 0.04em`) to ensure quick identification during rapid item scanning.

## Layout & Spacing

The layout philosophy favors generous margins, wide gutters, and expansive card interiors to foster an unhurried, organized browsing experience.

### Grid & Layout Strategy
- **Desktop (1024px+):** 12-column responsive grid centered within a maximum container width of `1280px`. Gutters are fixed at `1.5rem` (`24px`), with outer canvas padding at `2.5rem` (`40px`).
- **Tablet (768px - 1023px):** 8-column layout with `1.5rem` gutters and `2rem` outer margins. Item detail views collapse to a stacked split screen.
- **Mobile (< 768px):** 4-column layout with `1rem` (`16px`) gutters and `1.25rem` (`20px`) margins. Item listings collapse into full-width card modules.

### Vertical Rhythm & Density
- Spacing follows an intentional 4px/8px modular rhythm, favoring relaxed internal component padding (`space-md` and `space-lg`) so listings breathe naturally.
- Separation between primary thematic sections (e.g., search hero, recent feed, campus map locator) utilizes `space-xl` (`3rem`) to prevent cluttered, claustrophobic interfaces.

## Elevation & Depth

This design system avoids sterile drop-shadows and synthetic gray blurs in favor of physical paper stacking, tonal containment, and warm-tinted ambient glows.

### Tonal Stratification
- **Ground Floor:** `#EDF0DA` (Beige) forms the universal base.
- **Resting Layer (Cards & Surfaces):** Clean ivory containers (`#FBFBF7` or pure white `#FFFFFF` tinted with 1% warm amber) provide maximum content contrast against the canvas.
- **Raised/Selected Layer:** `#F0DFAD` (Vanilla Custard) surfaces float subtly above standard cards, marking items requiring user action or currently selected in filters.

### Warm Ambient Shadows
- **Card Rest:** `0 2px 8px -2px rgba(143, 92, 56, 0.06), 0 1px 3px 0 rgba(143, 92, 56, 0.04)`
- **Card Hover / Dropdown Menus:** `0 12px 24px -6px rgba(143, 92, 56, 0.10), 0 4px 8px -2px rgba(143, 92, 56, 0.05)`
- **Modals & Drawers:** `0 24px 48px -12px rgba(143, 92, 56, 0.16)`

### Structural Separation
- To complement elevation, delicate 1px borders using `#A89B8C` (Khaki Beige) at 35% opacity outline resting cards and input fields, reinforcing physical edge fidelity without visual harshness.

## Shapes

The shape vocabulary emphasizes approachability and tactile comfort through soft, generous curvatures.

### Corner Curvature Rules
- **Item Cards, Modal Windows, Banner Containers:** Explicitly use an exaggerated `rounded-2xl` (`1rem` to `1.25rem` / `16px - 20px`) boundary to create a friendly, approachable card silhouette reminiscent of campus index cards.
- **Buttons, Form Inputs, Filter Triggers:** Standardized at `0.5rem` (`8px`) to `0.75rem` (`12px`) for clear ergonomic affordance.
- **Badges, Tags, Pill Chips:** Fully rounded circular radiuses (`9999px`) to create distinction between functional cards and categorical micro-data.

## Components

### Buttons
- **Primary Action (Report Item / Submit):** Solid `#AA4465` (Berry Crush) fill, white text, semi-bold weight, `0.625rem 1.25rem` padding. On hover, deepen tone to `#913653` with subtle translateY(-1px).
- **Secondary Action (Browse / Filter):** Solid `#F0DFAD` (Vanilla Custard) fill, `#8F5C38` (Toffee Brown) text, subtle 1px border in `#A89B8C` (40% opacity). Hover state shifts fill to a deeper honey tint.
- **Tertiary / Ghost Button:** Transparent background, `#8F5C38` text, underline on hover with smooth 150ms ease.

### Badges & Status Chips
- **"Lost" Badge:** Pill-shaped, `#AA4465` background with white label text, or `#F7E8EC` background with `#AA4465` border and text.
- **"Found" Badge:** Pill-shaped, `#8F5C38` background with `#F0DFAD` label text, or `#F0DFAD` background with `#8F5C38` border and text.
- **Location Tag:** Small pill chip with `#A89B8C` (20% tint) background, `#8F5C38` label, paired with a small map pin icon.

### Cards (Lost/Found Item Listings)
- **Background & Structure:** White or pale ivory surface resting on the `#EDF0DA` page canvas, framed with a 1px border of `#A89B8C` at 30% opacity, rounded with `rounded-2xl` (16px).
- **Image Treatment:** Aspect ratio 4:3, soft inset radius (`12px`) with an inner border of 1px rgba(0,0,0,0.04) to cleanly frame user-uploaded item photos.
- **Content Flow:** Date & Location tag at top; Newsreader headline for item name (`headline-sm`); snippet in Plus Jakarta Sans (`body-sm`); bottom action row featuring claim trigger or match score.
- **Selected Card State:** Surface shifts to `#F0DFAD` with an accentuated 1.5px border of `#8F5C38`.

### Input Fields & Search Bars
- **Search Hero Input:** High-contrast ivory surface, 1px border in `#A89B8C` (50% opacity), soft focus ring using `#AA4465` at 30% opacity blur. Placeholder styled in `#8F5C38` at 50% opacity.
- **Select Dropdowns & Filters:** Backed by `#EDF0DA` or white, chevron icons rendered in `#8F5C38`.

### Checkboxes & Radio Buttons
- **Checkboxes:** Rounded squares (4px radius), 1.5px outline in `#8F5C38`. Checked state fills with `#AA4465` and white check icon.
- **Radios:** Circular, outline `#8F5C38`, inner active dot rendered in `#AA4465`.

### Campus Location Indicator (Specialized Component)
- A compact metadata card featuring building name, campus quadrant (e.g., "North Quad - Library 2F"), and designated locker/desk claim hours. Backed by `#F0DFAD` with a left structural accent bar in `#8F5C38`.