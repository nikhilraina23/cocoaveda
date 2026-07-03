---
name: Artisanal Noir
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#d3c3bd'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#9b8e88'
  outline-variant: '#4f4540'
  surface-tint: '#dec1b3'
  primary: '#dec1b3'
  on-primary: '#3f2c23'
  primary-container: '#3c2a21'
  on-primary-container: '#aa9084'
  inverse-primary: '#705a4f'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#2e2e2e'
  on-tertiary-container: '#979595'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#fbdcce'
  primary-fixed-dim: '#dec1b3'
  on-primary-fixed: '#281810'
  on-primary-fixed-variant: '#574238'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
---

## Brand & Style
The design system embodies an ultra-premium, artisanal chocolate experience that balances heritage with high-tech modernism. The brand personality is sophisticated, exclusive, and tactile, evoking the sensory indulgence of high-end confectionery. 

The visual style is **Modern Minimalist with Glassmorphic accents**. It utilizes heavy whitespace (or "dark space"), high-quality imagery, and subtle depth to create an "Apple-level" polish. The interface should feel like a digital boutique—quiet, confident, and effortless. Motion should be fluid and dampened, favoring ease-in-out transitions that mimic the viscosity of tempered chocolate.

## Colors
The palette is rooted in a **Dark Luxury** aesthetic. 
- **Primary (Chocolate Brown):** Used for deep backgrounds and core brand elements. It provides a warmer, more organic alternative to pure black.
- **Secondary (Gold Accents):** Reserved for high-value actions, micro-interactions, and premium signifiers (e.g., "Add to Bag" or membership badges). Use sparingly to maintain its impact.
- **Surface (Matte Black):** The foundation for the UI, providing a crisp contrast for product photography.
- **Typography & Accents (White):** High-contrast legibility for body text and primary icons.

Gradients should be used subtly to simulate light hitting silk or smooth chocolate surfaces, moving from `#3C2A21` to `#1A1A1A`.

## Typography
The typographic hierarchy relies on the tension between the editorial elegance of **Playfair Display** and the technical precision of **Plus Jakarta Sans**. 

- **Headlines:** Use Playfair Display for all expressive moments. It signals craftsmanship and luxury. For large displays, use tighter letter-spacing to create a "fashion-mag" look.
- **Body:** Plus Jakarta Sans provides a contemporary, approachable feel that ensures high readability on dark backgrounds. 
- **Labels:** Use uppercase Plus Jakarta Sans with generous letter-spacing for category labels, breadcrumbs, and small utility text to maintain an organized, premium structure.

## Layout & Spacing
The layout follows a **Fluid Grid** with generous margins to evoke a sense of exclusivity—luxury is often defined by "wasted" space. 

- **Desktop:** 12-column grid with 80px side margins. Content is often center-aligned or asymmetrically balanced to mimic high-end editorial layouts.
- **Mobile:** 4-column grid with 20px margins. 
- **Spacing Rhythm:** Based on an 8px scale. Use large vertical gaps (e.g., 120px or 160px) between sections to allow product photography to breathe. Avoid overcrowding elements; every item should feel like a gallery piece.

## Elevation & Depth
Depth is achieved through **Glassmorphism and Tonal Layering** rather than traditional drop shadows.

- **Surface Levels:** The base layer is `#1A1A1A`. Elevate content using cards with a subtle `#FFFFFF` stroke at 5-10% opacity.
- **Glass Effects:** Navigation bars and floating modals should use a backdrop blur (20px - 40px) with a semi-transparent fill of the primary chocolate color (`#3C2A21` at 70% opacity).
- **Glows:** Instead of shadows, use faint, colored outer glows in Gold (`#D4AF37`) at 15% opacity to highlight active states or featured products.

## Shapes
This design system uses a **Soft** shape language. While the brand is modern, sharp 90-degree corners feel too aggressive for a food-based luxury brand. 

- **Standard Elements:** Buttons and input fields use a 4px (0.25rem) radius for a "tailored" look.
- **Product Cards:** Use 8px (0.5rem) to provide a gentle container for photography.
- **Interactive Pill:** Use pill-shapes (rounded-full) exclusively for small tags or "Live" indicators to distinguish them from functional buttons.

## Components
- **Buttons:** Primary buttons are solid Gold (`#D4AF37`) with Matte Black text. Secondary buttons are "Ghost" style with a 1px white border and no fill. The hover state should involve a subtle scale increase (1.02x) and a soft glow.
- **Input Fields:** Minimalist design—bottom-border only or a very subtle 10% white stroke. Labels should use the `label-caps` style for a refined look.
- **Cards:** Product cards must have no visible background fill unless hovered. On hover, a glassmorphic pane appears with a 1px inner border.
- **Lists:** Use generous padding (24px+) between list items. Use the Gold accent for bullet points or bespoke artisanal icons.
- **Checkboxes/Radios:** Custom-styled to use Gold for the active state, maintaining a thin, elegant stroke weight (1px).
- **Navigation:** A persistent, centered glassmorphic dock or a high-aligned minimal bar. Use the `label-caps` typography for links.