# DESIGN.md: Data-List + Tools Website (design only)

A reusable design spec for a "browse a list, compare, use a tool" website: a filterable card grid, a calculator, explainer sections and an FAQ. The layout patterns are based on bloxxfruits.com. **All color, font and size values below are proposed starting values**, not extracted from that site. Replace them with your own brand. Do not reuse the original site's logo, artwork or copy.

---

## 1. Design Principles

1. **Tool first.** The interactive list sits right under the hero. Explanations come after.
2. **Numbers are the hero.** Values and stats are the largest, boldest text in any card.
3. **Never color alone.** Every status uses color + text label + arrow/icon.
4. **One accent for action, one for learning.** Purple = tools/actions, green = guides/info.
5. **Friendly and scannable.** Rounded shapes, generous spacing, short text blocks.
6. **Show the date and the disclaimer near the data**, never only in the footer.

---

## 2. Design Tokens

```css
:root {
  /* Color: proposed starting palette */
  --bg:            #0f1020;   /* page background (dark theme) */
  --surface:       #181a30;   /* cards, panels */
  --surface-2:     #20233f;   /* raised / hover / inputs */
  --border:        #2c3057;
  --text:          #f2f3fa;
  --text-muted:    #a4a8c8;

  --primary:       #7c5cff;   /* tools, buttons, active states (purple) */
  --primary-hover: #6a49f0;
  --on-primary:    #ffffff;
  --secondary:     #2fbf71;   /* guides, info links (green) */

  /* Status colors */
  --win:           #2fbf71;
  --fair:          #4aa3ff;
  --loss:          #ff5c6c;
  --warn:          #ffb547;

  /* Trend badge colors */
  --trend-stable:     #4aa3ff;
  --trend-overpaid:   #ff8a3d;
  --trend-underpaid:  #2fbf71;
  --trend-unstable:   #ffb547;
  --trend-rising:     #2fbf71;
  --trend-falling:    #ff5c6c;

  /* Rarity tags */
  --rarity-common:    #9aa0b8;
  --rarity-uncommon:  #4fd18b;
  --rarity-rare:      #4aa3ff;
  --rarity-legendary: #ffb547;
  --rarity-mythical:  #c05cff;
  --rarity-limited:   #ff5c9a;

  /* Type */
  --font-sans: "Inter", "Segoe UI", system-ui, -apple-system, "Noto Sans", "Noto Sans Arabic", "Noto Sans Devanagari", sans-serif;
  --fs-xs: 0.75rem;  --fs-sm: 0.875rem; --fs-base: 1rem;
  --fs-lg: 1.125rem; --fs-xl: 1.375rem; --fs-2xl: 1.75rem;
  --fs-3xl: 2.25rem; --fs-4xl: clamp(2rem, 5vw, 3.25rem);
  --lh-tight: 1.2; --lh-body: 1.6;

  /* Spacing (4px scale) */
  --s-1: 4px; --s-2: 8px; --s-3: 12px; --s-4: 16px;
  --s-5: 24px; --s-6: 32px; --s-7: 48px; --s-8: 72px;

  /* Shape */
  --r-sm: 8px; --r-md: 14px; --r-lg: 20px; --r-pill: 999px;

  /* Elevation */
  --shadow-card: 0 4px 16px rgba(0,0,0,.25);
  --shadow-pop:  0 12px 32px rgba(0,0,0,.4);

  /* Layout */
  --container: 1200px;
  --reading:   760px;
}

/* Optional light theme: swap the neutrals, keep accents */
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    --bg: #f6f6fb; --surface: #ffffff; --surface-2: #eeeef8;
    --border: #dcdcee; --text: #14152b; --text-muted: #5b5e7e;
  }
}
```

---

## 3. Typography

| Element | Size | Weight | Notes |
|---|---|---|---|
| H1 (hero) | `--fs-4xl` | 800 | Tight line height, max 2 lines |
| H2 (section) | `--fs-3xl` | 700 | 48px space above |
| H3 (sub-question) | `--fs-xl` | 700 | |
| H4 (card part) | `--fs-lg` | 600 | |
| Body | `--fs-base` | 400 | `--lh-body`, max width `--reading` |
| Caption | `--fs-sm` | 400 | Italic, muted, under images |
| Card value | `--fs-2xl` | 800 | `font-variant-numeric: tabular-nums` |
| Badge/label | `--fs-xs` | 700 | Uppercase optional, letter-spacing .04em |

Rules: one H1 per page. Use bold for key numbers and terms. Prose columns never exceed ~75 characters wide.

---

## 4. Layout

**Page skeleton (top to bottom)**

1. Sticky header
2. Hero (two columns: text left, artwork right)
3. Stat strip
4. Dismissible notice bar (notifications/subscribe)
5. **Main panel:** controls + card grid
6. Content sections (single readable column, alternating plain and tinted bands)
7. FAQ
8. Footer (4 columns)

**Container:** centered, max `--container`, side padding `--s-4` mobile / `--s-6` desktop.

**Section rhythm:** `padding-block: var(--s-8)` desktop, `var(--s-7)` mobile. Alternate `--bg` and a slightly tinted `--surface` band to separate sections.

**Card grid**

```css
.grid {
  display: grid;
  gap: var(--s-4);
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
```

Roughly 5 columns on wide desktop, 3 on tablet, 2 on phone, 1 on very small screens.

**Hero**
- Desktop: `grid-template-columns: 1.1fr .9fr`, gap `--s-7`, content vertically centered.
- Mobile: stacked, artwork below the text, CTAs full width.
- Two CTAs side by side: one filled primary, one outline. A third text link below.

---

## 5. Components

### 5.1 Header
- Height 64px, `--surface` background, bottom border, `position: sticky; top: 0`, blur backdrop optional.
- Left: logo + wordmark. Center/right: 4 to 5 text links. Far right: language button (globe icon) and overflow menu (⋮).
- Active link: primary color text + 2px underline.
- Mobile: links collapse into the ⋮ menu (slide-down panel).

### 5.2 Buttons
| Type | Style |
|---|---|
| Primary | `--primary` bg, `--on-primary` text, radius `--r-pill` or `--r-md`, padding 12px 22px, weight 700 |
| Secondary | transparent bg, 2px `--primary` border, primary text |
| Ghost/link | text only, underline on hover |

States: hover = darker bg + `translateY(-1px)`; focus = 3px outline in `--primary` with 2px offset; disabled = 50% opacity, no pointer.

### 5.3 Stat tile
- Big number (`--fs-3xl`, 800) over small muted label.
- Laid out in a row of 4 with dividers, or 2x2 on mobile.
- Background `--surface`, radius `--r-md`, padding `--s-4`.

### 5.4 Segmented toggle (e.g., Regular | Permanent)
- Pill container `--surface-2`, two options, selected one filled `--primary` with white text, smooth 150ms slide.
- Keyboard: arrow keys switch, `aria-pressed` on buttons.

### 5.5 Filter chips
- Pill, 1px `--border`, `--surface` bg, padding 6px 14px.
- Selected: `--primary` bg, white text.
- Horizontal scroll on mobile (no wrapping, hide scrollbar).
- Optional: 2 to 3 small thumbnails in front of the first chip as a visual hint.

### 5.6 Search + sort row
- Search input: full-width flexible, left magnifier icon, `--surface-2` bg, radius `--r-pill`, 44px high.
- Sort: select/dropdown to the right, same height.

### 5.7 Item card (signature component)

```
┌──────────────────────────┐
│ [rarity tag]   [trend ↗] │  top row: two small badges
│                          │
│        [ image ]         │  square, 96–120px, centered
│                          │
│ Name                     │  H4, 1 line, ellipsis
│ 2.88B                    │  value, biggest text
│ Demand  ▮▮▮▮▮▮▮▮▯▯  8/10 │  label + optional bar + number
│ Updated Dec 2, 2026      │  caption, muted
└──────────────────────────┘
```

- Background `--surface`, border 1px `--border`, radius `--r-md`, padding `--s-4`, `--shadow-card`.
- Hover: lift 2px, border turns `--primary`, shadow grows.
- Whole card is one link. Focus ring visible.
- Missing data: show muted text ("No value set yet") instead of a number.
- Optional extra rows (small, muted): type, price in currency A, price in currency B.

### 5.8 Badges (rarity and trend)
- Pill, `--fs-xs`, weight 700, padding 3px 10px.
- Style: tinted background (`color-mix` of the status color at ~18%) + solid colored text + 1px border of the same color.
- Always include text, plus an arrow for trends (↗ ↘ →).

### 5.9 Result badges (Win / Fair / Loss)
- Larger pill (padding 6px 16px, `--fs-base`), solid fill with white or dark text.
- Win = `--win`, Fair = `--fair`, Loss = `--loss`.
- Show a one-line explanation under or beside it.

### 5.10 Calculator / quick-check widget
- Panel `--surface`, radius `--r-lg`, padding `--s-5`.
- Two input fields side by side ("You give" / "You receive") that stack on mobile, plus a primary Check button.
- Result row: difference percentage (large) + result badge, animated fade-in.
- Inputs: 48px high, `--surface-2`, radius `--r-md`, focus ring in `--primary`.

### 5.11 Top-N ranked bars
- Row: rank number, image (36px), name, bar, value.
- Bar track `--surface-2`, fill `--primary`, radius `--r-pill`, width proportional to the largest value.
- Heading above and an italic caption below.

### 5.12 Callout boxes
| Variant | Left border / icon color |
|---|---|
| Tip 💡 | `--secondary` |
| Note ℹ️ | `--fair` |
| Warning ⚠️ | `--warn` |
| Highlight 🔥 | `--primary` |

Style: `--surface` bg, 4px left border in the variant color, radius `--r-md`, padding `--s-4`, bold label then text.

### 5.13 Two-column pros/cons list
- Two cards side by side (stack on mobile): green-tinted header "Do this when…", red/orange-tinted header "Hold off when…". Bulleted lists with check or cross icons.

### 5.14 Tables
- Full width inside a horizontal-scroll wrapper.
- Header row `--surface-2`, bold; rows separated by 1px `--border`; zebra striping optional; cell padding 12px 16px; first column bold.
- Highlight a result cell with the result badge.

### 5.15 Step list
- Numbered circles (32px, `--primary`, white number) joined by a thin vertical line; step title bold, description muted beneath.

### 5.16 Accordion (FAQ)
- Each item: `--surface` row, radius `--r-md`, 1px border, question left, small topic tag right, chevron that rotates on open.
- Panel animates height (200ms). Only one open at a time is optional.
- Topic filter chips above (same style as 5.5).

### 5.17 Info disclosure ("How it works")
- Small "i" icon button that expands a muted panel above the list with 2 to 3 sentences.

### 5.18 Notice bar / subscribe prompt
- Slim bar below the stats: icon, one sentence, primary button "Subscribe", close ✕ at the end. Dismissal remembered per session.

### 5.19 Mini quiz
- Question card, 2 to 3 answer buttons (outline), on selection show green/red feedback + 1 line explanation, "Next" button, progress dots.
- No-JS fallback: a plain link to the related guide.

### 5.20 Infographic frame
- Image/SVG centered in a rounded `--surface` frame, `max-width: 100%`, italic caption beneath. Use consistent illustration style (flat shapes, same accent colors).

### 5.21 Footer
- 4 columns (Brand + short blurb, Tools, Company, Legal/Languages), collapsing to 2 then 1.
- `--surface` bg, top border, muted links that turn primary on hover, small copyright line, "Back to top" link.
- Include the disclaimer line ("unofficial, estimates only").

---

## 6. Interaction & Motion

- Transitions: 150 to 200ms ease-out for hover, color and transform. Accordion and drawer: 200 to 250ms.
- Card hover: `translateY(-2px)` + shadow.
- Toggle slide: 150ms.
- Results/calculator output: fade + 8px upward slide-in.
- Respect `prefers-reduced-motion: reduce` (remove transforms, shorten to 0.01ms).
- Skeleton shimmer for card grid while loading.

---

## 7. Responsive Rules

| Breakpoint | Behavior |
|---|---|
| ≥1200px | 5-col grid, full nav, hero two columns |
| 900–1199px | 4-col grid |
| 600–899px | 3-col grid, nav in ⋮ menu, hero stacks |
| <600px | 2-col grid, chips scroll horizontally, full-width CTAs, stat tiles 2x2, tables scroll sideways |
| <380px | 1-col grid |

Touch targets at least 44x44px. Sticky header stays at 64px (56px on mobile).

---

## 8. Accessibility

- Text contrast at least 4.5:1 on all surfaces (check muted text on `--surface`).
- Visible focus ring on every interactive element.
- Status never conveyed by color alone (text + arrow).
- Images: descriptive `alt`; decorative images `alt=""`.
- Toggles/chips use `aria-pressed` or `role="tab"`; accordion uses `aria-expanded`.
- Quiz and widgets have non-JS fallbacks.
- Support RTL (see below).

---

## 9. Internationalization / RTL

- Use logical CSS properties: `margin-inline`, `padding-inline`, `inset-inline-start`, `text-align: start`.
- Set `dir="rtl"` on `<html>` for Arabic and mirror: header order, chevrons, step-line side, callout left border becomes right border, arrow icons.
- Keep numerals and currency suffixes (K, M, B) readable. Wrap numbers in `<bdi>` where mixed with RTL text.
- Font stack must include fallbacks for Arabic, Cyrillic and Devanagari.

---

## 10. Implementation Notes

- Build with CSS variables so re-theming is one file.
- Prefer a single design-system stylesheet + small component classes (`.card`, `.badge`, `.chip`, `.btn`, `.callout`).
- Images: WebP/SVG, lazy-loaded, fixed aspect ratio to prevent layout shift.
- Use `font-variant-numeric: tabular-nums` for all values.
- Keep the hero artwork and card images consistent in style (same lighting, same background treatment).

---

## 11. Customization Checklist

- [ ] Replace palette in §2 with your brand colors (keep the roles: primary, secondary, win/fair/loss, trend)
- [ ] Choose your font (keep a wide-script fallback stack)
- [ ] Create your own logo, hero artwork and item images
- [ ] Rename the card fields to fit your data (value, demand, trend, rarity → your own metrics)
- [ ] Decide dark-only or dark + light themes
- [ ] Test all breakpoints and RTL
- [ ] Run a contrast check on muted text and badges
