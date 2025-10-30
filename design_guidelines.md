# Design Guidelines: Andrey Ryzhov Portfolio (Updated)

## Design Approach

**Reference-Based Approach**: Inspired by luni.app and Omada's playful 3D aesthetic—WebGL-driven immersive experiences, curved organic shapes, vibrant micro-interactions, and Gen Z-friendly approachability. Balances fun, engaging design with professional developer credibility through polished execution.

**Core Philosophy**: "Show personality through interaction" - let playful design demonstrate technical skill while maintaining professional trust.

**Color Philosophy**: Masculine, tech-forward palette—deep blues (hsl 220°, primary), vibrant oranges (hsl 30°, secondary), and cyan accents (hsl 190°). Avoids pink/purple tones while maintaining the playful, energetic vibe of the luni.app reference.

---

## Typography System

**Primary Font**: Inter (Google Fonts CDN)
- Hero/Display: 56px-80px, font-weight 700-800, tight letter-spacing (-0.01em)
- Section Headers: 40px-56px, font-weight 700
- Body Large: 18px-22px, font-weight 500, line-height 1.6
- Body Regular: 16px, font-weight 400, line-height 1.7
- Labels: 12px-14px, font-weight 600, uppercase, letter-spacing 0.08em

**Accent Font**: Space Grotesk for playful callouts and tagline (Google Fonts)

**Typography Style**: Softer hierarchy with rounded forms, friendly tone in copy ("Let's build something cool" vs. "Contact for projects")

---

## Layout System

**Spacing Scale**: Tailwind units of 4, 8, 12, 16, 24, 32
- Component padding: p-6, p-8, p-12
- Section spacing: py-20, py-32
- Element gaps: gap-6, gap-8, gap-12

**Shape Language**: 
- Border radius: rounded-2xl (16px), rounded-3xl (24px) for cards
- Avoid sharp rectangles—use rounded-full for buttons, rounded-3xl for containers
- Organic blob shapes for background decorations (SVG with border-radius)

**Container Strategy**:
- Full-bleed sections: w-full with colored backgrounds
- Content: max-w-6xl mx-auto px-6
- Text blocks: max-w-2xl for readability

---

## Component Architecture

### Navigation
**Style**: Floating pill-shaped nav bar (rounded-full)
- Background: Frosted glass effect (backdrop-blur)
- Logo: Left, text-lg font-bold
- Links: Horizontal, text-sm font-medium with pill hover backgrounds
- Sticky positioning, shrinks slightly on scroll

### Hero Section
**Layout**: Full viewport (85vh), split layout
- Left (60%): Large 3D animated element (floating geometric shape or playful 3D character rendered via Three.js)
- Right (40%): Name (text-6xl font-bold), tagline with typewriter effect, CTA button (rounded-full, px-8 py-4)
- Background: Gradient mesh with animated grain texture
- Floating UI cards: Small cards with tech stack icons orbit the 3D element

### About Section
**Layout**: Curved container (rounded-3xl) with two-column grid
- Left: Headshot with playful tilt animation, surrounded by floating badge elements (skills as rounded pills)
- Right: Personal statement (text-xl), skills breakdown with animated progress bars
- Background: Soft gradient card elevated with shadow
- Interactive hover: Skill badges rotate slightly on mouse proximity

### Portfolio Grid
**Layout**: Bento-box style asymmetric grid
- Cards: Varying sizes (grid-cols-12 with col-span-4, col-span-8, col-span-6)
- Card design: rounded-3xl, project image with gradient overlay, title (text-2xl), tech tags as rounded pills
- Hover: Card lifts (translateY -8px), image parallax shift, reveal "View Project" button with blur background
- 3D effect: Cards tilt toward cursor on hover (perspective transform)
- Grid: 4-6 featured projects in staggered layout

### Skills/Tech Stack Section
**Layout**: Horizontal scrolling carousel
- Cards: Rounded-2xl containers, icon (48px Heroicons), tech name, playful description
- Scroll: Smooth horizontal scroll with snap-scroll, infinite loop effect
- Animation: Cards scale and glow subtly as they enter viewport center

### Testimonials/Social Proof
**Layout**: Stacked cards with perspective depth
- Cards: Overlapping testimonial cards (rounded-3xl), quote, name, role
- Animation: Cards separate on scroll with parallax depth effect
- Alternative: Social media embed-style cards showing GitHub contributions, Twitter praise

### Contact Section
**Layout**: Centered card (max-w-3xl, rounded-3xl)
- Heading: "Let's create something amazing" (text-5xl)
- Contact grid: 2-column (email, Telegram, GitHub) with large icons (Heroicons 56px), animated on hover
- 3D CTA button: Primary button with depth effect, micro-interaction on click (ripple)
- Background: Animated gradient blob shapes

### Footer
**Layout**: Full-width, minimal
- Left: Copyright, built with [tech stack] badges
- Right: Social icons (rounded-full backgrounds)
- Center: Playful tagline ("Coded with ❤️ and ☕")

---

## Animation Specifications

**Technology Stack**: Three.js for 3D WebGL, GSAP with ScrollTrigger for scroll animations

**3D Elements**:
- Hero: Floating geometric shape (torus, sphere) with rotation, mouse-follow interaction
- Background: Subtle particle system or floating geometric elements
- Performance: Low-poly models, optimized shaders, disable on mobile

**Scroll Animations**:
- Section entries: Fade + subtle scale (0.95→1.0), trigger at 15% viewport
- Cards: Stagger reveal with spring physics (100ms offset)
- Parallax: Background blobs move at 0.3x speed
- Smooth scroll: CSS scroll-behavior: smooth

**Micro-interactions**:
- Buttons: Scale pulse on hover (1.0→1.05), ripple effect on click
- Cards: Magnetic cursor effect (subtle pull toward cursor)
- Links: Underline slide animation with rounded ends
- Icons: Rotate or bounce on hover
- Form inputs: Border glow on focus

**Mobile Adjustments**: Disable 3D WebGL, reduce parallax, simplify to fade-only animations

---

## Iconography

**Library**: Heroicons (outline and solid variants) via CDN
- Navigation/UI: 20px-24px
- Skills/features: 40px-48px
- Contact: 56px
- Use solid variant for filled states, outline for default

---

## Images

**Hero Section**: No large hero image—3D WebGL element is the focal point with gradient mesh background

**Portfolio Projects**:
- High-quality project screenshots (1920x1080px)
- Each card: Full-bleed image with 50% gradient overlay (dark to transparent from bottom)
- Showcase 4-6 diverse projects with strong visual hierarchy
- Include UI mockups, live site captures, or feature highlights

**About Section**: 
- Professional but approachable headshot (round or rounded-3xl frame)
- Photo style: Warm lighting, casual expression, slight tilt for personality

**Background Decorations**: Abstract blob SVGs, gradient meshes, geometric patterns (not photographs)

---

## Responsive Behavior

**Breakpoints**:
- Mobile (base): Single column, simplified 3D (or disabled), larger touch targets (min 48px)
- Tablet (md): Two-column grids, medium 3D complexity
- Desktop (lg+): Full layout, complex 3D animations, all interactions enabled

**Mobile-First Priorities**:
- Hero: Stack vertically, 2D illustration instead of 3D
- Portfolio: Single column grid with swipe gesture
- Navigation: Hamburger menu with slide-in panel (rounded-3xl)
- Reduce animation duration 40%, disable parallax

---

## Key Design Differentiators

1. **3D WebGL Integration**: Hero's floating 3D element as signature visual
2. **Curved Everything**: No harsh rectangles—rounded-2xl/3xl/full throughout
3. **Playful Micro-interactions**: Magnetic cursors, hover tilts, animated blobs
4. **Bento Grid Layout**: Asymmetric portfolio showcasing creativity
5. **Frosted Glass UI**: Backdrop-blur navigation and overlay elements
6. **Approachable Copy**: Friendly tone maintains professionalism through polish
7. **Vibrant Depth**: Layered cards, shadow elevation, perspective transforms create visual richness

This design proves technical excellence through playful, sophisticated execution while remaining approachable and engaging.