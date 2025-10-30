# Design Guidelines: Andrey Ryzhov Portfolio

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Red Collar agency's minimalist aesthetic combined with b-egg.farm's advanced scroll animations. This portfolio emphasizes bold typography, clean layouts, and sophisticated motion design to demonstrate technical excellence through execution.

**Core Philosophy**: "Value is proven by action, not words" - the design itself should be the proof of capability.

---

## Typography System

**Primary Font**: Inter or Manrope (via Google Fonts CDN)
- Hero/Display: 72px-96px, font-weight 700-800, tight letter-spacing (-0.02em)
- Section Headers: 48px-64px, font-weight 700
- Body Large: 20px-24px, font-weight 400-500, line-height 1.6
- Body Regular: 16px-18px, font-weight 400, line-height 1.7
- Captions/Labels: 14px, font-weight 500, uppercase, letter-spacing 0.1em

**Accent Font**: Space Grotesk for key statements (Google Fonts)
- Used sparingly for the tagline "Ценность доказывается делом, а не словом"

---

## Layout System

**Spacing Scale**: Tailwind units of 4, 8, 12, 16, 24, 32
- Component internal spacing: p-4, p-8
- Section vertical spacing: py-24, py-32
- Element gaps: gap-8, gap-12, gap-16

**Container Strategy**:
- Full-bleed sections: w-full
- Content containers: max-w-7xl mx-auto px-8
- Text content: max-w-4xl for optimal readability

---

## Component Architecture

### Intro Overlay (Initial Screen)
**Layout**: Full-viewport overlay (100vh/100vw) with centered card
- Card: max-w-2xl, subtle border, minimal padding (p-12)
- Content: Author name (text-3xl), brief description (2-3 lines, text-lg), "Перейти" button
- Animation: Card fades in with scale (0.95→1.0), text reveals line-by-line with stagger
- Exit Animation: Overlay morphs/dissolves with elastic easing as main content slides up

### Navigation
**Style**: Minimal fixed header
- Logo/Name: Left-aligned, text-xl font-bold
- Menu links: Right-aligned horizontal, text-sm uppercase tracking-wide
- Scroll Progress: 2px height indicator at top edge (0-100% width)
- Behavior: Fades out on scroll down, reappears on scroll up

### Hero Section
**Layout**: Full viewport (90-100vh), centered content
- Name: Massive display text (text-8xl), split-text animation on load
- Tagline: Below name, text-2xl, fade-in with upward motion
- Scroll indicator: Animated chevron/text at bottom (subtle pulse)
- No background image - pure typography focus with subtle gradient overlay

### Portfolio Grid
**Layout**: Masonry or asymmetric grid
- Cards: Varying heights (400px-600px), full-bleed images with overlay on hover
- Card content: Project title (text-3xl), category (text-sm uppercase), brief description
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 with gap-8
- Hover: Image scales (1.0→1.05), overlay reveals with project details sliding up
- Scroll Animation: Cards fade + translate in from bottom with stagger (100ms between each)

### About Section
**Layout**: Two-column split (lg:grid-cols-2)
- Left: Large text block with key statement, text-4xl font-bold
- Right: Skills/approach breakdown with icon markers (Heroicons)
- Scroll Animation: Columns slide in from opposite directions, converge at center

### Contact Section
**Layout**: Centered, minimal
- Contact methods: Vertical stack with large icons (text-6xl), gap-12
- Email/Telegram/GitHub links with hover underline animation
- No traditional form - direct communication links only
- CTA: "Let's work together" (text-5xl) with subtle reveal animation

---

## Animation Specifications

**Technology Stack**: GSAP 3 with ScrollTrigger plugin (CDN)

**Scroll-Driven Transitions**:
- Each section: Opacity 0→1, translateY(80px)→0, triggered at 20% viewport entry
- Parallax: Background elements move at 0.5x scroll speed
- Text reveals: Split text with each line/word fading + sliding with 50ms stagger
- Pin sections: Portfolio section pins while cards animate through
- Smooth scrolling: Locomotive Scroll or native CSS scroll-behavior: smooth

**Micro-interactions**:
- Links: Underline grows from center on hover (transform: scaleX)
- Cards: Subtle shadow increase + lift on hover (translateY -4px)
- Buttons: Background expands from center (pseudo-element scale animation)
- Cursor: Custom cursor that scales up on interactive elements (optional enhancement)

**Performance**: Use will-change sparingly, transform/opacity only, requestAnimationFrame for custom animations

---

## Iconography

**Primary Library**: Heroicons (outline variant) via CDN
- Navigation: 24px icons
- Skills/features: 32px icons
- Contact: 48px icons
- Social links: 20px icons in footer

---

## Images

**Hero Section**: No background image - typography-first approach with subtle geometric shapes or gradient mesh

**Portfolio Projects**: 
- High-quality project screenshots (1600x1200px minimum)
- 3-6 featured projects showcasing diverse work
- Images should have strong composition and visual hierarchy
- Consider before/after, UI mockups, or live site captures

**About Section**: Optional professional photo or abstract visual representation (geometric portrait, code visualization)

---

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column, reduced font sizes (scale 0.6-0.8), simplified animations
- Tablet (md): Two columns where applicable, medium font scale
- Desktop (lg+): Full layout with all animation complexity

**Animation Adjustments**:
- Mobile: Reduce animation duration by 30%, disable parallax, simplify scroll effects
- Prefer fade-in over complex transform animations on mobile

---

## Key Design Differentiators

1. **Intro Overlay**: Unique entry experience that transitions seamlessly to main site
2. **Typography Dominance**: Oversized, bold type hierarchy creates immediate impact
3. **Asymmetric Layouts**: Breaking grid occasionally for visual interest (staggered portfolio cards)
4. **Morphing Transitions**: Sections flow into each other rather than hard cuts
5. **Restrained Palette**: Monochrome foundation allows work to be the visual star

This design prioritizes sophistication through restraint, technical excellence through smooth animations, and professional credibility through polish.