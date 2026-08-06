# PLAN: Premium Hero Section Redesign

## Information Gathered

After reviewing the current codebase, I have a clear picture:

### Current State:

- **Hero.tsx**: Uses Tailwind CSS classes with gradient indigo→purple colors, max-w-[1280px], px-6 padding, grid layout with responsive breakpoints
- **Navbar.tsx**: Fixed navbar that changes on scroll, not the floating glass pill style requested
- **index.css**: CSS variables with slightly different colors (primary #6366f1, secondary #8b5cf6 vs requested #8B5CF6 primary, #6366F1 secondary)
- **ParticleBackground.tsx**: Canvas-based particles with indigo color (rgba(99, 102, 241))
- **App.tsx**: Loads all components with mouse position tracking
- **index.html**: Loads Poppins (400-800) and Inter (300-700) fonts

### Key Deviations from Requirements:

1. **Navbar**: Not floating glass pill (999px rounded). Currently changes on scroll.
2. **Background colors**: Uses #0B1120 as bg, needs deeper #050816 with specific glows
3. **Layout**: max-width 1280px vs requested 1400px, padding 24px vs requested 80px
4. **Heading**: Uses text-5xl to text-8xl responsive vs requested fixed 90px with line-height 0.9
5. **Name gradient**: Currently ALL "Siva Kumar" has gradient (indigo→purple), should be gradient from #8B5CF6→#60A5FA
6. **Stat cards**: Not exactly 180px×95px with rounded 20px as specified
7. **Profile image**: Currently 72-80 (288-320px) vs requested 380px. Also not exactly double ring purple glow
8. **Code editor**: Max-w-sm vs requested 480px width, rounded 22px
9. **Buttons**: Not exactly 52px height, 16px rounded
10. **Colors**: Need to swap primary/secondary per spec

---

## Plan

### File 1: `src/index.css`

- Update CSS variables to match exact color specs:
  - primary: #8B5CF6 (purple)
  - secondary: #6366F1 (indigo)
  - accent: #60A5FA (blue)
  - bg-primary: #050816 (deeper navy)
- Update glass values with rgba(12,18,40,.70) backdrop
- Add new utility classes for the exact design needs

### File 2: `src/components/ParticleBackground.tsx`

- Update particle color to use #8B5CF6 (primary purple)
- Add small star-like particles (tiny dots with varying opacity)
- Add soft purple and blue radial glow gradients to canvas

### File 3: `src/components/Navbar.tsx`

- Complete redesign into floating glass pill:
  - Border-radius: 999px
  - Background: rgba(12,18,40,.70)
  - Backdrop-filter: blur(24px)
  - Border: 1px solid rgba(255,255,255,.08)
  - Height: 72px
  - Logo: Purple circular with "KS", next to it "Koduru Siva"
  - Nav items as rounded pill buttons
  - Active state: gradient pill
  - Hover: purple glow

### File 4: `src/components/Hero.tsx`

- Complete redesign:
  - Layout: max-width 1400px, padding-left/right 80px, min-height 100vh
  - Grid: 50%/50% split, vertically centered
  - Badge: Green dot + "Available for Internships" in glass pill
  - Heading: Poppins ExtraBold, 90px, line-height 0.9. "Siva Kumar" gradient #8B5CF6→#60A5FA
  - Role badges: Glass pills with icons
  - Description: max-width 600px, two lines
  - Buttons: 52px height, 16px rounded, 3 styles (gradient, glass, outline)
  - Stats: 3 glass cards 180px×95px, rounded 20px
  - Profile: 380px circular with double purple glow ring, floating animation
  - Code editor: 480px wide, rounded 22px, glass, macOS dots, developer.js, syntax highlighting

### File 5: `src/components/MouseGlow.tsx`

- Update glow color to use #8B5CF6 (purple) primary

---

## Files to Edit:

1. `src/index.css` - CSS variables and utility classes
2. `src/components/ParticleBackground.tsx` - Particle/stars system
3. `src/components/Navbar.tsx` - Floating glass pill navbar
4. `src/components/Hero.tsx` - Complete hero redesign
5. `src/components/MouseGlow.tsx` - Glow color update

## Follow-up Steps:

1. Verify the dev server builds and runs without errors
2. Test responsive behavior across breakpoints
3. Verify all animations work correctly
