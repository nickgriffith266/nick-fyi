# Design Guidelines: Personal Portfolio Website

## Design Approach
**Reference-Based Approach** inspired by marco.fyi's playful, creative portfolio aesthetic. The design emphasizes personality through clean tile-based layouts, smooth interactions, and a warm, minimal color palette. Focus on creating an inviting, personal experience that showcases work with clarity and charm.

## Color Palette
- **Background**: Soft olive/sage `#E8E5DA`
- **Card Backgrounds**: White `#FFFFFF` with subtle transparency (rgba(255, 255, 255, 0.9))
- **Text Primary**: Dark charcoal `#2D2D2D`
- **Text Secondary**: Warm gray `#666666`
- **Project Accent Border**: Muted terracotta `#CC8B65` (3px solid border on project tiles only)
- **Interactive Hover**: Slight darkening of backgrounds (5% opacity change)

## Typography
**Font Stack**: 
- Primary: Inter or similar modern sans-serif via Google Fonts
- Fallback: system-ui, -apple-system, sans-serif

**Hierarchy**:
- Hero/H1: 48px/56px (desktop), 32px/40px (mobile), font-weight: 600
- H2 Headings: 32px/40px (desktop), 24px/32px (mobile), font-weight: 600
- H3/Card Titles: 20px/28px, font-weight: 500
- Body Text: 16px/24px, font-weight: 400
- Small Text/Labels: 14px/20px, font-weight: 400
- Letter spacing: -0.01em for headings, normal for body

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 20, 24, 32
- Micro spacing (within components): 2, 4
- Component spacing: 8, 12, 16
- Section spacing: 20, 24, 32

**Container Widths**:
- Max content width: `max-w-6xl` (1152px)
- Section padding: `px-4` (mobile), `px-8` (tablet), `px-12` (desktop)
- Vertical section padding: `py-12` (mobile), `py-16` (tablet), `py-20` (desktop)

**Grid System**:
- Work page grid: `grid-cols-1 md:grid-cols-2` with `gap-6 md:gap-8`
- All tiles maintain equal heights within their row

## Component Library

### Navigation Bar
- Fixed position at top, subtle shadow or 1px bottom border
- Height: 64px
- Horizontal layout with tabs: About, Work, Contact
- Active state: Underline accent (2px terracotta) or bolder font-weight
- Smooth scroll behavior to sections or route changes
- Hover state: Subtle color shift

### Tiles/Cards
**Standard Tile** (Company/Work):
- Background: White with subtle shadow (`shadow-md`)
- Border-radius: 12px
- Padding: 24px
- Structure: Title → One-line description → Screenshot placeholder → Hover overlay
- Hover: Scale 1.02, shadow-lg transition (300ms ease)
- Cursor: pointer

**Project Tile** (Distinguished):
- All standard tile properties
- Additional: 3px solid terracotta border (`border-[#CC8B65]`)

**Tile Content Structure**:
- Company/Project name: H3 weight, margin-bottom: 8px
- Tagline: Secondary text color, margin-bottom: 16px
- Screenshot area: Aspect ratio 16:9, background placeholder gradient
- Hover overlay: "View Details" centered text appearing on hover

### Detail Page
- Back button (top-left): Arrow icon + "Back" text
- Hero section: Logo placeholder (80px circle) + Title (H1)
- Content sections with clear labels: "My Role", "Tools", "Timeline", "Description", "Context"
- Tools: Pill/tag layout with terracotta accents
- Spacing between sections: 24px

### About Page
**Profile Section**:
- Two-column layout on desktop (image left, intro right)
- Profile image: 240px rounded rectangle, placeholder background
- Intro text: Large body text (18px/28px)

**Info Tile**:
- Single white card containing all six subsections
- Each subsection: Bold label (14px uppercase, letter-spacing: 0.05em) + content text
- Vertical spacing between subsections: 20px
- Internal padding: 32px

### Contact Page
**Email Form**:
- Centered, max-width: 500px
- Input fields: Height 48px, border-radius 8px, border 1px solid #D1D5DB
- Labels: 14px, margin-bottom 8px
- Message textarea: Min-height 120px
- Submit button: Terracotta background, white text, padding 12px 32px, border-radius 8px
- Button hover: Darken background 10%

**Social Section**:
- Heading "Watch Me Run"
- Icons: 32px size with 8px spacing
- Icon links: Strava, Email with accompanying descriptive text
- Layout: Horizontal on desktop, vertical stack on mobile

## Images
- **Profile Image**: Placeholder for about page, 240px rounded rectangle with gradient background
- **Screenshot Placeholders**: 16:9 aspect ratio rectangles within work tiles, subtle gradient backgrounds
- **No large hero image** - this portfolio prioritizes clean tile layouts over hero imagery

## Animations
**Minimal and Purposeful**:
- Tile hover: Scale 1.02 + shadow increase (300ms ease-out)
- Navigation active state: Underline slide-in (200ms ease)
- Page transitions: Fade-in (400ms ease) - no sliding/complex animations
- Button hover: Background color transition (200ms ease)
- NO scroll-triggered animations, parallax, or decorative motion

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (2-column grids, expanded spacing)

## Accessibility
- Focus states: 2px solid terracotta outline with 2px offset
- Contrast ratios: Maintain WCAG AA standards (4.5:1 for body text)
- Keyboard navigation: All interactive elements tabbable in logical order
- Alt text: Descriptive placeholders for all images