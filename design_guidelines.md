# GOATUP Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from crypto platforms like Coinbase, Uniswap, and dYdX, with bold contrast and high-impact visuals typical of DeFi interfaces. The design emphasizes trust, transparency, and cutting-edge technology.

## Core Design Elements

### A. Color Palette
**Dark Mode (Primary)**
- Background: 0 0% 0% (Pure black)
- Surface: 0 0% 10% (Dark gray cards/containers)
- Border: 60 100% 50% (Electric yellow)
- Primary: 60 100% 50% (Vibrant yellow - brand color)
- Text Primary: 0 0% 100% (White)
- Text Secondary: 0 0% 80% (Light gray)
- Success: 122 39% 49% (Green for positive metrics)
- Error: 4 90% 58% (Red for negative indicators)

### B. Typography
**Font Stack**: 'Segoe UI', system-ui, -apple-system, sans-serif
- **Hero Title**: 3.5rem (56px), 900 weight, uppercase, 2px letter-spacing, yellow
- **Section Titles**: 2.5rem (40px), 700 weight, yellow with left border accent
- **Chart Titles**: 1.5rem (24px), 600 weight, yellow, centered
- **Body Text**: 1.1rem (17.6px), 400 weight, light gray
- **Data Points/Stats**: 3rem (48px), 700 weight, yellow for numbers
- **Labels**: 1.1rem, uppercase, 1px letter-spacing, light gray

### C. Layout System
**Spacing Scale**: Use Tailwind units of 2, 4, 5, 8, 10, 12, 16, 20, 24, 32
- Container max-width: 1200px
- Section vertical spacing: py-20 (80px)
- Card padding: p-8 (32px)
- Grid gaps: 30px (gap-[30px])
- Mobile adjustments: Reduce by 50% for small screens

### D. Component Library

**Logo Implementation**
- Replace SVG with provided image (8AzerIAQ_400x400_1760893028875.jpg)
- Container: 120px × 120px with rounded-[20px]
- Background: Maintain yellow (#ffff00) background
- Shadow: 0 10px 40px rgba(255, 255, 0, 0.3)
- Image should be centered, covering container with object-fit
- Maintain existing hover glow effect on hero section

**Stat Cards**
- Background: Dark gray with yellow border (2px)
- Border radius: 15px
- Hover: Lift effect (-10px translateY) with yellow glow shadow
- Number display: 3rem yellow text
- Label: 1.1rem uppercase light gray

**Chart Containers**
- Background: Dark gray (#1a1a1a)
- Yellow border: 2px solid
- Border radius: 15px
- Padding: 30px
- Chart.js visualizations with yellow as primary color

**Feature Cards**
- Base: Dark background with subtle gray border
- Hover state: Yellow border with glow effect
- Icon: 3rem emoji/SVG at top
- Title: 1.5rem yellow
- Description: Light gray body text

**Data Point Badges**
- Inline pills with yellow background
- Black text, bold weight
- Padding: 5px 15px
- Border radius: 20px
- Use for highlighting key metrics inline

**CTA Section**
- Yellow gradient background (60 100% 50% to 60 100% 65%)
- Black text for contrast
- Button: Black background, yellow text and border
- Hover: Scale 1.1 with yellow glow, invert colors
- Generous padding: 60px vertical

**Comparison Table**
- Yellow headers with black text
- Dark row backgrounds
- Hover: Subtle gray highlight
- Checkmarks: Green (✓)
- Crosses: Red (✗)
- 2px yellow border around entire table

**Timeline Items**
- Left yellow border (3px)
- Dark background
- Yellow year headers
- Rounded corners (10px)
- Stacked vertically with spacing

### E. Interactions
**Minimal Animations**
- Card hover: Subtle lift with shadow (0.3s ease)
- Button hover: Scale 1.1 (0.3s ease)
- Logo glow: Subtle pulsing glow (2s infinite alternate)
- Chart transitions: Native Chart.js animations only
- No parallax, no scroll-triggered effects

## Images
**Hero Logo**: Use provided image (8AzerIAQ_400x400_1760893028875.jpg) in 120×120px container with yellow background and rounded corners. The image should be the focal point of the hero section alongside the GOATUP title.

**Note**: This site does NOT have a large hero image - it uses a dark gradient background with logo and text focus.

## Accessibility
- Maintain high contrast (yellow on black, white text on dark)
- All interactive elements have visible focus states
- Chart data includes text alternatives
- Responsive breakpoint at 768px for mobile optimization