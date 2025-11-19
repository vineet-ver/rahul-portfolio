# Design Guidelines: Dark Portfolio Web Application

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Apple's developer pages (premium dark aesthetic, sophisticated animations) and Stripe's product showcases (clean layouts, purposeful motion). This portfolio demands a visually striking, immersive experience that showcases technical expertise through design excellence.

## Typography System

**Font Families:**
- Primary: 'Inter' (headings, body text, UI elements)
- Monospace: 'JetBrains Mono' (code snippets, technical details, accent text)

**Type Scale:**
- Hero Headline: 4xl-6xl (56-72px), font-weight 700, tracking-tight
- Section Headings: 3xl-4xl (36-48px), font-weight 600
- Subheadings: xl-2xl (24-30px), font-weight 500
- Body Text: base-lg (16-18px), font-weight 400, line-height relaxed
- Code/Technical: sm-base (14-16px), JetBrains Mono, font-weight 400

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 8, 12, 16, 24 (e.g., p-4, gap-8, my-16, py-24)

**Container Strategy:**
- Full-viewport sections (100vh) for Hero and major dividers
- Content sections: max-w-7xl with generous vertical padding (py-24 to py-32)
- Grid layouts: 12-column system for flexible content arrangement

## Component Library

### Navigation
Glass-morphism header with blur effect, sticky positioning, transforms on scroll to condensed state. Logo left, navigation links center, CTA button right. Backdrop blur with subtle border and dark background (rgba(26, 26, 26, 0.8)).

### Hero Section
Full-viewport immersive experience with WebGL 3D background (animated geometric shapes, particle effects). Centered content with large headline, subheading, dual CTA buttons (primary "View Projects" + secondary "Contact"). Buttons have backdrop-blur backgrounds for visibility over 3D graphics. Subtle scroll indicator at bottom.

### Project Showcase
Masonry grid layout (3 columns desktop, 2 tablet, 1 mobile) with project cards featuring:
- Large preview image/video thumbnail
- Gradient overlay on hover revealing project title, tech stack tags, and quick description
- Modal expansion for detailed case studies with multiple screenshots, live demo links, and GitHub repos
- Filter buttons above grid (All, Web Apps, Games, Mobile) with active state highlighting

### About Section
Two-column layout (60/40 split):
- Left: Professional photo with gradient border effect, short bio paragraph
- Right: Animated skill bars showing proficiency levels, staggered reveal on scroll
- Below: Timeline component showing experience/education with year markers and descriptions

### Skills Grid
4-column grid (responsive to 2, then 1) of technology cards with:
- Icon/logo for each technology
- Name and proficiency indicator
- Subtle glow effect on hover using accent color

### Contact Section
Split layout:
- Left: Animated contact form (name, email, message) with glass-morphism inputs, floating labels, and submit button
- Right: Contact information cards (email, social links) with icons and subtle animations
- Background: Subtle gradient overlay with floating geometric shapes

### Footer
Full-width dark section with:
- Social media icon links with hover glow effects
- Copyright and credits
- Back-to-top button with smooth scroll

## Visual Effects & Animations

**Scroll Animations:**
- Parallax backgrounds moving at 0.5x scroll speed
- Fade-in-up animations for content sections (stagger children by 100ms)
- Progress indicators showing scroll depth

**3D Graphics:**
- Hero: Rotating wireframe sphere with particle field using Three.js
- Section dividers: Animated gradient waves or geometric patterns
- Interactive cursor effects: Particles following mouse movement

**Micro-interactions:**
- Button hover: Scale 1.05, glow effect with accent color
- Card hover: Lift effect (translateY -8px), shadow increase
- Skill bar animations: Fill from 0 to percentage on scroll into view
- Link underlines: Animated gradient border on hover

**Glass-morphism Implementation:**
- backdrop-filter: blur(12px)
- background: rgba(15, 32, 39, 0.6)
- border: 1px solid rgba(255, 255, 255, 0.1)
- Applied to navigation, cards, and form inputs

## Images

**Hero Section:** No static hero image - WebGL 3D canvas fills the viewport with animated graphics

**Project Cards:** Each project requires a featured image (16:9 aspect ratio, 1200x675px recommended). Images should showcase the app/game interface or key visual from the project.

**About Section:** Professional headshot or portrait (square format, 600x600px minimum) with subtle gradient border treatment.

**Background Elements:** Abstract geometric patterns or gradient meshes as decorative elements behind content sections (low opacity, non-distracting).

## Layout Specifications

**Section Order:**
1. Hero (100vh) - WebGL 3D background, centered content
2. Featured Projects Grid (natural height) - 3-column masonry
3. About/Skills (split section) - Two-column layout with timeline below
4. Full Project Showcase (expanded grid) - Filterable, 6-9 projects
5. Contact (natural height) - Split form/info layout
6. Footer (compact)

**Responsive Breakpoints:**
- Mobile: Stack all columns, reduce padding to py-12
- Tablet (768px): 2-column grids, maintain glass effects
- Desktop (1024px+): Full multi-column layouts, enhanced animations

This creates a premium, technically sophisticated portfolio that balances impressive visual effects with professional content presentation, perfectly suited for showcasing development work.