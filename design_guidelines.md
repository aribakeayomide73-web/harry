# Design Guidelines for Harry's Portfolio

## Design Approach
**Selected Approach:** Custom dark mode portfolio with neon blue accent system, inspired by modern developer portfolios with emphasis on typography and minimalism.

## Core Design Philosophy
- **Dark Mode First:** Deep charcoal/near-black background (#0a0a0a to #111111)
- **Neon Blue Accent:** Primary highlight color (#00d4ff or similar cyan-blue) for interactive elements, borders, and glows
- **Type-Driven:** Content hierarchy through typography scale, not decorative elements
- **Generous Whitespace:** Sections breathe with ample padding and spacing

## Typography System
- **Headings:** Modern display font with strong character (DM Sans Bold or similar)
- **Body Text:** Clean sans-serif (Inter or Satoshi) for optimal readability
- **Hierarchy:** 
  - Hero name: 4xl-6xl, bold, with subtle neon glow
  - Section titles: 3xl-4xl, medium weight
  - Project titles: xl-2xl, semibold
  - Body: base to lg, regular weight, reduced opacity (#e5e5e5 or rgba(255,255,255,0.9))

## Layout & Spacing
- **Spacing Units:** Primarily use Tailwind units of 4, 8, 12, 16, and 24 for consistency
- **Section Padding:** py-24 to py-32 on desktop, py-16 on mobile
- **Container:** max-w-6xl centered with px-6 on mobile, px-8 on desktop
- **Grid Gap:** gap-8 to gap-12 for project cards

## Section Specifications

### About/Hero Section
- Full viewport height (min-h-screen) with centered content
- Name "Harry" prominently displayed with subtle neon glow effect
- Title "Full Stack Developer" below name
- Tagline in lighter opacity
- Bio paragraph (max-w-2xl) with increased line-height (leading-relaxed)
- Circular portrait (w-32 h-32 to w-48 h-48) with neon blue border/ring
- Smooth scroll indicator at bottom

### Work Section
- **Layout:** Mosaic grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- **Project Cards:**
  - Dark card background (#1a1a1a) with subtle border (#333333)
  - Auto-generated gradient hero images (3:2 aspect ratio) using canvas with tech stack colors
  - Project title with hover neon glow
  - Short description (text-sm, reduced opacity)
  - Tech stack tags as pills (px-3 py-1, text-xs, neon blue border, transparent background)
  - "View Project" button with neon blue border, glow on hover
- **Card Interaction:** Subtle lift on hover (translate-y-1), enhanced border glow

### Contact Section
- **Layout:** Single column, centered (max-w-2xl)
- **Form Fields:**
  - Dark input backgrounds (#1a1a1a)
  - Neon blue focus border
  - White text, placeholder at 50% opacity
  - Consistent padding (px-4 py-3)
- **Submit Button:** Neon blue background with glow effect, white text
- **Social Links:** Icon grid below form, icons with neon blue on hover, subtle glow

### Navigation & Footer
- **Navbar:** Fixed or sticky, dark background with blur backdrop, minimal links (About, Work, Contact)
- **Footer:** Centered text, social icons, copyright, all in reduced opacity

## Interactive Elements

### Buttons
- Primary (PDF Download, Form Submit): Neon blue background, white text, strong glow on hover
- Secondary (View Project): Neon blue border, transparent background, glow on hover
- All buttons: px-6 py-3, rounded corners (rounded-md to rounded-lg), smooth transitions

### Animations
- Fade-in on scroll for sections (Framer Motion)
- Smooth page transitions
- Hover states: subtle scale (scale-105), glow intensification
- Project cards: staggered entrance animations

### Glow Effects
- Text glow: box-shadow with neon blue at 50% opacity, blur-md
- Button glow: Similar shadow, intensifies on hover
- Dividers: 1px lines with neon blue at 20% opacity

## Images
**Hero Section:** Circular portrait placeholder (actual photo of Harry to be provided) with neon blue ring/border effect
**Project Cards:** Auto-generated gradient backgrounds using canvas/CSS gradients based on tech stack colors (React=blue tones, Node.js=green tones, etc.)
**Overall:** Minimal use of images; type and glowing accents drive the aesthetic

## Component Consistency
- Card pattern: dark background, subtle border, hover lift
- Input pattern: dark field, neon focus state, consistent padding
- Icon pattern: simple line icons, neon blue on hover
- All interactive elements share neon blue accent and glow treatment

## Accessibility
- Sufficient contrast on dark backgrounds (text at 90%+ opacity)
- Focus states clearly visible with neon blue outlines
- Form validation messaging in readable contrast
- Semantic HTML throughout

## PDF Export Design
- Clean one-page layout with project summaries
- Minimal neon accent (print-friendly)
- Auto-generated cover art using gradient/geometric patterns
- Modern typography matching site aesthetic