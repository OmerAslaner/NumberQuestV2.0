---
name: Kinetic Overdrive
colors:
  surface: '#111318'
  surface-dim: '#111318'
  surface-bright: '#37393e'
  surface-container-lowest: '#0c0e12'
  surface-container-low: '#1a1c20'
  surface-container: '#1e2024'
  surface-container-high: '#282a2e'
  surface-container-highest: '#333539'
  on-surface: '#e2e2e8'
  on-surface-variant: '#e4bfb1'
  inverse-surface: '#e2e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#ab8a7d'
  outline-variant: '#5b4137'
  surface-tint: '#ffb599'
  primary: '#ffb599'
  on-primary: '#5a1c00'
  primary-container: '#ff5f00'
  on-primary-container: '#531a00'
  inverse-primary: '#a63b00'
  secondary: '#b9f1ff'
  on-secondary: '#00363f'
  secondary-container: '#00e0ff'
  on-secondary-container: '#005f6d'
  tertiary: '#d1bcff'
  on-tertiary: '#3c0090'
  tertiary-container: '#a37cff'
  on-tertiary-container: '#380086'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbce'
  primary-fixed-dim: '#ffb599'
  on-primary-fixed: '#370e00'
  on-primary-fixed-variant: '#7f2b00'
  secondary-fixed: '#a5eeff'
  secondary-fixed-dim: '#00daf8'
  on-secondary-fixed: '#001f25'
  on-secondary-fixed-variant: '#004e5a'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d1bcff'
  on-tertiary-fixed: '#23005b'
  on-tertiary-fixed-variant: '#5700c9'
  background: '#111318'
  on-background: '#e2e2e8'
  surface-variant: '#333539'
typography:
  display-hero:
    fontFamily: anybody
    fontSize: 48px
    fontWeight: '900'
    lineHeight: 44px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: anybody
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: anybody
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 32px
  headline-md:
    fontFamily: anybody
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: jetbrainsMono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: jetbrainsMono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: archivoNarrow
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  label-stats:
    fontFamily: jetbrainsMono
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 18px
spacing:
  unit: 4px
  container-margin: 20px
  gutter: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is built for high-performance mobile gaming environments, targeting an audience that values speed, precision, and competitive intensity. The brand personality is aggressive, forward-leaning, and unapologetically digital. 

The aesthetic is a fusion of **High-Contrast Bold** and **Cyber-Techno Minimalism**. It utilizes heavy slanted typography to imply constant motion and speed. Visual depth is achieved through emissive properties—where elements appear to glow or pulse—creating a premium, high-tech interface that feels powered by an internal energy source. Surfaces are dark and technical to allow vibrant accent colors and glow effects to command maximum attention.

## Colors

The palette is anchored in a "Void Black" (`#0A0C10`) base to provide a high-contrast foundation for neon accents. 

- **Primary (Neon Orange):** Used for critical calls to action, active states, and "level up" moments. It represents heat, energy, and urgency.
- **Secondary (Electric Blue):** Used for technical information, secondary navigation, and "safe" interactive zones. It represents technology and cold precision.
- **Tertiary (Cyber Purple):** Used sparingly for rare items, special notifications, or depth-layering in gradients.
- **Functional Colors:** Success is rendered in a sharp lime green; errors in a high-saturation magenta to ensure they aren't lost against the orange primary.

## Typography

Typography is a tool for expressing velocity. Headlines use **Anybody** with a mandatory 10-12 degree italic slant to create a sense of forward momentum. For technical data, player stats, and inventory counts, **JetBrains Mono** provides a "hacker/developer" aesthetic that feels precise and high-tech.

**Usage Rules:**
- **Headlines:** Always uppercase and italicized for maximum impact.
- **High-Contrast Treatment:** Critical text should use a "knockout" style (Black text on a Neon Orange background) or a thin 1px Electric Blue stroke with no fill for decorative background elements.
- **Stats:** Numbers should always be rendered in the monospaced font to prevent layout shifting during rapid value updates.

## Layout & Spacing

This design system employs a **Fluid Grid** model optimized for landscape and portrait mobile gaming. The rhythm is based on a 4px hard grid, ensuring all elements align to a technical, systematic structure.

- **Margins:** A 20px safe area is maintained on all screen edges to prevent interference with hardware bezels or touch-sensitive edges.
- **Layout:** Elements should favor horizontal stacking in menus. Use asymmetrical layouts (e.g., a larger card on the left, two smaller ones on the right) to avoid a "static" corporate feel.
- **Density:** High density is preferred. Information should be tightly packed but clearly separated by high-contrast borders or color blocks.

## Elevation & Depth

In this system, depth is not created by physical shadows, but by **Luminance and Emissive Layering**.

- **Level 0 (Base):** Void Black `#0A0C10`.
- **Level 1 (Surface):** Dark Grey `#1A1D23` with a 1px inner stroke of 10% white to define edges.
- **Level 2 (Active):** Surfaces that "glow." Use a subtle outer bloom (0px 0px 15px) using the Primary or Secondary color at 30% opacity.
- **Glassmorphism:** Use for overlays and HUD elements. A heavy background blur (20px) with a 5% white tint creates a "heads-up display" effect that floats over the game world.

## Shapes

The shape language is **Aggressive and Angular**. Sharp corners (0px radius) are the default to maintain a digital, high-tech feel. 

To add visual interest, use "clipped corners" (45-degree chamfers) on large containers and buttons rather than rounded corners. This architectural approach reinforces the gaming aesthetic. If a container must be rounded, it is only for "soft" notification toasts, which use a maximum 4px radius.

## Components

### Buttons
- **Primary:** Neon Orange background, Black bold italic text. On hover/tap, add an outer glow of the same color.
- **Secondary:** Ghost style. 2px Electric Blue border, transparent background, Electric Blue text.
- **Action:** Clipped corner geometry is required for all primary action buttons.

### Badges & Status
- **Rank Badges:** Use high-saturation gradients (e.g., Tertiary to Secondary). 
- **Glow Effect:** All badges must feature a 2px "rim light" (a bright top-edge highlight) to appear 3D and tactile.

### Input Fields
- **Style:** Underline-only or 2-sided border (left and bottom). 
- **Focus State:** The border glows Electric Blue, and a small "Scanning..." label appears in the corner in JetBrains Mono.

### Cards
- **Structure:** 1px stroke borders are mandatory. Backgrounds should be slightly lighter than the base (approx. 5-8% lighter).
- **Header:** Use a contrasting color block (e.g., a thin Neon Orange strip at the top) to categorize the card type.

### Progress Bars
- **Style:** Segmented bars (blocks) rather than a solid smooth line. This visualizes progress as "loading modules" or "incremental power-ups."