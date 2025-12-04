# InstaVintage Design Guidelines

## Design Approach

**Aesthetic Direction**: Vintage-Modern Fusion
- Draw inspiration from Instagram's clean, photo-first interface combined with retro Polaroid nostalgia
- Blend warm, nostalgic vintage elements with crisp, contemporary UI patterns
- Reference: Instagram's visual clarity + Etsy's handcrafted aesthetic + retro camera interfaces

**Core Principles**:
- Photo-centric: User images are the hero, UI supports without competing
- Tactile warmth: Vintage-inspired elements feel handcrafted and personal
- Effortless customization: Complex options presented simply

---

## Typography

**Font Families** (via Google Fonts):
- **Display/Headings**: "Playfair Display" - classic, elegant serif for brand personality
- **Body/UI**: "Inter" - modern, clean sans-serif for excellent readability
- **Accent/Labels**: "DM Sans" - geometric sans for tags, buttons, metadata

**Type Scale**:
- Hero headline: text-6xl (60px) / font-bold
- Section headings: text-4xl (36px) / font-semibold
- Subsections: text-2xl (24px) / font-medium
- Body: text-base (16px) / font-normal
- Labels/metadata: text-sm (14px) / font-medium
- Cart pricing: text-lg (18px) / font-semibold

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Tight spacing: p-2, gap-2 (component internals)
- Standard spacing: p-4, gap-4, m-6 (cards, sections)
- Generous spacing: p-8, py-12, py-16 (section padding)
- Hero spacing: py-24 (dramatic vertical space)

**Container Strategy**:
- Max-width: max-w-7xl (1280px) for main content
- Hero: Full-width with inner max-w-6xl
- Service area: max-w-6xl with generous padding
- Cart sidebar: Fixed 400px width (desktop)

**Grid System**:
- Frame options: grid-cols-2 md:grid-cols-4 gap-4
- Polaroid previews: Flexible grid based on selections
- Mobile-first: Single column base, expand to multi-column on md+

---

## Component Library

### Header & Navigation
- Sticky header: bg-white/95 backdrop-blur, subtle shadow on scroll
- Logo: "InstaVintage" in Playfair Display, medium size
- Minimal nav: Cart icon with item count badge (top-right)
- Height: h-20

### Hero Section
- Full-width background with warm vintage overlay
- Centered content: max-w-4xl
- Headline + subheadline + CTA button stack
- Vertical padding: py-32 md:py-40
- CTA button: Large, rounded-full, with backdrop-blur background when over image

### Upload Interface
- Large dropzone: Dashed border, rounded-2xl, min-h-96
- Icon: Upload cloud icon (Heroicons) at 96px size
- Drag-and-drop with visual feedback (border color change)
- File browser button: Secondary style, centered below icon
- Uploaded image preview: Aspect-ratio preserved, rounded corners

### Frame Filter Options
- Horizontal scrollable gallery (desktop) / Grid (mobile)
- Each frame: Visual thumbnail preview showing frame style
- Card design: rounded-xl, border-2, hover state with scale transform
- Selected state: Bold border, subtle shadow
- Frame styles: Classic White, Vintage Cream, Black Border, Wood Frame, Metallic Silver, Retro Rainbow

### Size Selection
- Radio button group styled as cards
- Each size option: Clear label (2x2, 2.5x2.5, 3x3, 2x3) + price
- Visual indicator: Small Polaroid icon showing proportions
- Layout: grid-cols-2 md:grid-cols-4, gap-4

### Polaroid Preview
- Live preview showing user photo within selected frame
- Center-aligned with generous margin
- Drop shadow for depth: shadow-2xl
- Rotate slightly for playful vintage feel: rotate-1 or -rotate-1
- Scale on hover for interactivity

### Cart Component
- Slide-in drawer (mobile) / Fixed sidebar (desktop)
- Cart items: Stacked vertically with dividers
- Each item shows: Thumbnail preview (120px), frame name, size, price
- Remove button: Small X icon, subtle hover state
- Subtotal row: Bold text, separator line above
- Checkout button: Full-width, prominent, rounded-lg

### Footer
- Simple centered layout: py-12
- Contact info: Email, phone stacked vertically
- Social links: Icon row with subtle hover effects
- Copyright: Small text, muted color

---

## Images

**Hero Background**:
- Large hero image showing scattered Polaroid photos on warm wooden surface
- Vintage camera or photo developing scene as alternative
- Apply warm overlay (sepia/cream tint) for brand consistency
- Image should convey nostalgia, memories, and tangible photography

**Frame Thumbnails**:
- Small preview images (200x250px) showing each frame style with sample photo
- Consistent lighting and background across all thumbnails
- Use placeholder photos: scenic landscapes, portraits, pets

**Empty States**:
- Charming illustration or icon for empty cart
- Friendly imagery for "no image uploaded" state

---

## Interaction Patterns

- Smooth transitions: transition-all duration-300
- Hover states: Subtle scale (hover:scale-105) or shadow increase
- Loading states: Spinner for upload, skeleton screens for processing
- Success feedback: Checkmark animation when item added to cart
- Minimal animations: Focus on functional feedback, avoid decorative motion

---

## Accessibility

- High contrast text ratios (WCAG AA minimum)
- Focus states: Prominent ring-2 ring-offset-2 on interactive elements
- Alt text for all images and frame previews
- Keyboard navigation for all interactive components
- ARIA labels for icon-only buttons (cart, upload, remove)