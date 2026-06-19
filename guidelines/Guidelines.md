# COFFEE HOUSE — Design Guidelines

## Aesthetic Stance
**Editorial / Specialty Goods.** Warm, print-informed, serif-forward. Inspired by specialty coffee culture — think Kinfolk, Monocle, and third-wave café menus. Rich browns and cream with gold accents; generous whitespace; photography-driven storytelling.

---

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| Primary Brown | `#6F4E37` | Logo, headings on light, active filter, add-to-cart buttons, icons |
| Gold Accent | `#D4AF37` | Primary CTAs, prices, star ratings, social icons, hover states |
| Cream Background | `#FFFDD0` | Page background, menu section, testimonials section |
| Dark Text | `#2C2C2C` | Body copy, card titles, footer background |
| Card White | `#FFFFFF` | Cards, header, about section, contact section |
| Beige Accent | `#D2B48C` | Hero subheading, product descriptions, image fallback bg, muted text |

---

## Typography

| Role | Family | Weight | Size | Color |
|---|---|---|---|---|
| Display Headline | Playfair Display | Bold 700 | 48–64px desktop / 36px mobile | `#FFFFFF` or `#2C2C2C` |
| Section Heading | Playfair Display | Bold 700 | 40–48px | `#2C2C2C` |
| Subheading | Playfair Display | Regular 400 | 28px | `#6F4E37` |
| Body | Inter | Regular 400 | 16px | `#2C2C2C` |
| Labels / Caps | Inter | Bold 700 | 13–14px uppercase | varies |
| Price | Playfair Display | Bold 700 | 24px | `#D4AF37` |
| Card Title | Inter | SemiBold 600 | 18px | `#2C2C2C` |
| Card Description | Inter | Regular 400 | 14px | `#6F4E37` |

---

## Sections

1. **Header** (80px) — sticky, white bg, shadow on scroll. Logo left, nav center, gold "Order Now" button right. Mobile: hamburger.
2. **Hero** (100svh − 80px, min 600px) — full bleed coffee shop photo + rgba(0,0,0,0.45) overlay. Centered headline, subheading, two CTA buttons.
3. **Product Showcase** — cream bg. "Our Menu" heading. Active/inactive filter pills. 4-col desktop / 2-col tablet / 1-col mobile product grid.
4. **About Us** — white bg. 2-col (image left, copy right) on desktop; stacked on mobile.
5. **Order CTA** — gradient `#6F4E37 → #8B6F47`. Centered headline + two CTAs.
6. **Testimonials** — cream bg. 3-col grid (1-col mobile) of white cards with stars, italic quotes, author.
7. **Location & Contact** — white bg. 2-col (map iframe + contact info). Gold social icon circles.
8. **Footer** — dark `#2C2C2C` bg. 4-col grid: brand, quick links, legal, email subscribe.

---

## Component Patterns

### Buttons
- **Primary**: `#D4AF37` fill, `#2C2C2C` text, `rounded-md`, Inter Bold 14px uppercase, `px-8 py-4`
- **Outline**: transparent fill, `2px solid` border (gold on dark, white on gradient), same sizing

### Product Card
- White bg, `rounded-xl`, `shadow-[0_4px_16px_rgba(0,0,0,0.08)]`, hover lift + image zoom
- 240px image area at top, product details below

### Filter Pill
- **Active**: `#6F4E37` fill, white text, `rounded-full`
- **Inactive**: white fill, `#D2B48C` border, `#6F4E37` text

### Testimonial Card
- White bg, `rounded-xl`, gold stars, italic quote, author name in brown bold

---

## Layout Grid
- Max content width: `max-w-7xl` (1280px) centered
- Section horizontal padding: `px-6 md:px-10`
- Card grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` (products), `md:grid-cols-3` (testimonials)
- About / Contact: `lg:grid-cols-2` with `gap-14`–`gap-16`

---

## Responsive Breakpoints
| Breakpoint | Width | Changes |
|---|---|---|
| Mobile | < 640px | 1-col grids, stacked CTAs, hamburger nav, smaller headings |
| Tablet | 640–1024px | 2-col product grid, stacked about/contact |
| Desktop | > 1024px | 4-col product grid, 2-col about/contact, full nav |
