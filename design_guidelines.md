# Premium Hat Store Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from premium e-commerce experiences (Airbnb's clean aesthetics, Net-a-Porter's luxury presentation, Everlane's transparency storytelling). Focus on sophisticated, gallery-quality presentation that emphasizes craftsmanship and heritage.

## Typography System
- **Primary Font**: Playfair Display (serif, Google Fonts) - Headers, brand moments
- **Secondary Font**: Inter (sans-serif, Google Fonts) - Body text, UI elements
- **Hierarchy**:
  - Hero headline: text-6xl md:text-7xl, font-serif
  - Section headers: text-4xl md:text-5xl, font-serif
  - Product names: text-xl md:text-2xl, font-serif
  - Body text: text-base md:text-lg, font-sans
  - Prices: text-lg, font-sans, font-medium
  - Captions: text-sm, font-sans

## Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Card spacing: p-6 md:p-8
- Grid gaps: gap-4 md:gap-6 for products, gap-8 md:gap-12 for sections
- Container: max-w-7xl mx-auto px-6 md:px-8

## Page Structure (7 Sections)

### 1. Navigation
Sticky header with logo left, nav links center (Shop, Story, Craft), cart icon right. Height h-20, backdrop-blur-md on scroll.

### 2. Hero Section (80vh)
Full-width hero image showcasing signature hat in lifestyle setting. Centered overlay with:
- Brand name (text-5xl md:text-7xl)
- Tagline: "Handcrafted Heritage Since 1923" (text-xl md:text-2xl)
- Primary CTA button with blurred background (backdrop-blur-md, semi-transparent background)

### 3. Product Gallery
Grid layout: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
Each product card:
- Square aspect ratio image (aspect-square)
- Product name below image
- Price with underline hover effect
- Quick view button on hover
No descriptions in grid - keep clean and gallery-like

### 4. Featured Product Spotlight
Two-column layout (lg:grid-cols-2):
- Left: Large product image with 2-3 alternate angle thumbnails below
- Right: Product details (name, price, materials, size guide, add to cart)
Showcases one signature piece in detail

### 5. Brand Story Section
Asymmetric two-column layout:
- Left (60%): Long-form narrative text with pull quote callout
- Right (40%): Heritage image (vintage workshop or founder portrait)
Include timeline of key brand milestones (3-4 events)

### 6. Sourcing & Craftsmanship
Three-column grid (grid-cols-1 md:grid-cols-3):
- Materials card: Image of raw materials (felt, leather), description
- Process card: Artisan at work image, manufacturing steps
- Quality card: Close-up detail shot, quality guarantees
Each card includes icon from Heroicons, heading, and detailed paragraph

### 7. Footer (Multi-Element)
Four-column grid collapsing to stacked mobile:
- About & social links
- Customer service links
- Newsletter signup form
- Trust badges (secure checkout, free returns, lifetime warranty icons)
Secondary navigation and copyright below

## Component Library

### Navigation
- Transparent initially, solid on scroll
- Minimal border-b divider
- Icons: Heroicons (shopping-bag, user, menu)

### Product Cards
- Clean white background
- Subtle shadow on hover (hover:shadow-lg transition)
- Image fills card edge-to-edge
- Text padding p-4

### Buttons
- Primary: Solid with subtle rounded corners (rounded-md)
- Secondary: Outline style
- On images: backdrop-blur-md with semi-transparent treatment
- Padding: px-8 py-3

### Forms
- Minimal border inputs (border-b only style)
- Floating labels
- Focus state with underline animation

### Image Treatments
- Product images: Clean, studio-quality on white/light backgrounds
- Lifestyle images: Warm, natural lighting showing hats in context
- Detail shots: Macro photography showing craftsmanship

## Animations
Minimal and purposeful:
- Smooth scroll behavior
- Fade-in on scroll for section reveals (intersection observer)
- Product card hover lift (transform transition)
- Navigation backdrop blur on scroll

## Images Specification

**Hero Section**: Large hero image (1920x1080) - Lifestyle shot of person wearing signature fedora in urban setting, natural lighting, professional photography quality

**Product Gallery**: 12-16 product images (800x800) - Studio shots on white background, consistent lighting, multiple hat styles (fedoras, bowlers, newsboy caps, wide-brim)

**Featured Spotlight**: 4 images - Main product (1200x1200) + 3 alternate angles (400x400)

**Brand Story**: 1 heritage image (800x1000) - Black and white or sepia-toned vintage workshop photograph

**Sourcing Cards**: 3 images (600x800) - Raw materials close-up, artisan crafting hat, finished detail macro shot

**Footer**: Trust badge icons as SVGs from Heroicons

All images should convey premium quality, craftsmanship, and timeless style. Photography style: Clean, warm tones, natural lighting, emphasis on texture and detail.