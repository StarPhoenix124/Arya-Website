# Charminar Indian Restaurant & Catering — Website

A premium, cinematic, fully interactive restaurant website for **Charminar Indian Restaurant & Catering**, San Diego's premier Hyderabadi restaurant.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first config via `@theme`)
- **Framer Motion** — parallax, scroll-linked animations, reveal effects
- **lucide-react** — icons
- **Google Fonts** — Playfair Display, Cormorant Garamond, DM Sans (browser-loaded)

## Getting Started

```bash
cd charminar
npm install
npm run dev      # Development server (Turbopack)
npm run build    # Production build
npm run start    # Production server
```

## Project Structure

```
charminar/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, Navbar, Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Tailwind v4 theme, custom CSS, animations
│   ├── about/page.tsx      # Our Story page
│   ├── catering/page.tsx   # Catering services page
│   ├── gallery/page.tsx    # Photo gallery page
│   ├── contact/page.tsx    # Visit Us / Contact page
│   └── menu/page.tsx       # Interactive full menu page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav, mobile menu, scroll transform
│   │   └── Footer.tsx      # Full footer with hours, contact, CTA strip
│   ├── home/
│   │   ├── Hero.tsx        # Full-screen parallax hero with steam + embers
│   │   ├── FeaturedDishes.tsx  # Signature dishes grid
│   │   ├── BrandStory.tsx  # Brand story with parallax image
│   │   ├── BiryaniSpotlight.tsx # Cinematic biryani focus section
│   │   ├── SocialProof.tsx # Count-up stats + guest reviews
│   │   ├── CateringPreview.tsx # Catering teaser
│   │   └── LocationPreview.tsx # Hours, map, address
│   ├── menu/
│   │   ├── MenuFilters.tsx         # Dietary/category filter bar
│   │   ├── MenuItemCard.tsx        # Individual menu item card
│   │   └── MenuCategorySection.tsx # Category section with filtered items
│   ├── effects/
│   │   ├── SteamEffect.tsx     # CSS animated steam wisps
│   │   ├── EmberParticles.tsx  # Floating ember/gold particles
│   │   ├── ParallaxSection.tsx # scroll-linked parallax wrapper
│   │   └── FadeInView.tsx      # Intersection-observer reveal animation
│   ├── catering/
│   │   └── CateringForm.tsx    # Catering inquiry form with validation
│   ├── gallery/
│   │   └── GalleryGrid.tsx     # Masonry gallery with lightbox
│   └── shared/
│       └── SectionHeader.tsx   # Reusable section header component
│
└── data/
    └── menu.ts     # ALL menu data: categories, items, prices, dietary tags
```

## Menu Data

All menu data lives in `data/menu.ts`. It was transcribed from the provided menu images:

- **Vegetarian Starters** (11 items) — $6.99–$16.99
- **Non-Vegetarian Starters** (19 items) — $15.99–$19.99
- **Tandoor Kebabs** (7 items) — $15.99–$19.99
- **Vegetarian Entrées** (13 items) — $15.99–$16.99
- **Non-Vegetarian Entrées** (20 items) — $16.99–$18.99
- **Fresh Tandoor Breads** (5 items) — $2.99–$3.99
- **Charminar Biryanis** (6 items) — $15.99–$21.99
- **Rice & Sides** (6 items) — $2.99–$5.99

Each item includes: `name`, `description`, `price`, `tags` (vegan/vegetarian/glutenFree/nuts/spicy/hot), `featured` (crown items), and `newlyAdded`.

## Adding Real Photography

Image swap points are clearly marked with comments throughout:

```tsx
{/* Real image goes here */}
{/* <Image src={`/images/dishes/${dish.id}.jpg`} alt={dish.name} fill className="object-cover" /> */}
```

Place images in `/public/images/dishes/` and `/public/images/gallery/` and uncomment the `<Image>` tags.

## Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `gold-500` | `#C9A227` | Primary gold accent |
| `gold-300` | `#E8C97A` | Light gold, text highlights |
| `cream-200` | `#F5EDD8` | Primary text on dark |
| `charcoal-900` | `#0A0A0B` | Darkest background |
| `ember-500` | `#E8732A` | Hot/spicy accent |

### Typography

- **Display/Headings**: Playfair Display (serif) — elegant, premium, editorial
- **Subheadings/Pullquotes**: Cormorant Garamond (serif) — literary, warm
- **Body/UI**: DM Sans (sans-serif) — clean, modern, readable

### Animation Philosophy

- All animations use **Framer Motion** with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` easing
- Parallax layers use `useScroll` + `useTransform`
- Reveal animations use `useInView` with a `-60px` root margin
- Steam uses layered CSS keyframe animations with staggered delays
- Ember particles use CSS `--dx`/`--dy` custom properties for drift direction

## Customization

- **Business hours, phone, address**: Update in `Footer.tsx` and `ContactPage`
- **Order online URL**: Search for `charminarsd.com/order-online` and update
- **Social links**: Update in `Footer.tsx`
- **Catering email**: Update `catering@charminarsd.com` in `CateringPage`
- **Menu items**: Edit `data/menu.ts`

## Content Sources Used

1. **Live website** (charminarsd.com) — business details, phone, address, catering angle
2. **Attached menu images** (Pages 1–5) — complete menu transcription
3. **Reasonable inference** — biryani category, rice/sides, business hours structure
