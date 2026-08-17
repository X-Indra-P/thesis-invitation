---
name: Thesis Defense
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#efeee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c19'
  on-surface-variant: '#574142'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#8b7171'
  outline-variant: '#debfbf'
  surface-tint: '#a93441'
  primary: '#6b0119'
  on-primary: '#ffffff'
  primary-container: '#8b1e2d'
  on-primary-container: '#ff9da0'
  inverse-primary: '#ffb3b4'
  secondary: '#b80e2b'
  on-secondary: '#ffffff'
  secondary-container: '#dc2f41'
  on-secondary-container: '#fffbff'
  tertiary: '#333232'
  on-tertiary: '#ffffff'
  tertiary-container: '#494949'
  on-tertiary-container: '#bab8b7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdada'
  primary-fixed-dim: '#ffb3b4'
  on-primary-fixed: '#40000b'
  on-primary-fixed-variant: '#881c2b'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b2'
  on-secondary-fixed: '#410008'
  on-secondary-fixed-variant: '#92001e'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2de'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 84px
    fontWeight: '900'
    lineHeight: 90px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  annotation:
    fontFamily: Bricolage Grotesque
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 18px
spacing:
  unit: 4px
  gutter: 24px
  margin-edge: 40px
  column-gap: 32px
---

## Brand & Style
The design system is built for the high-stakes, intellectual intensity of an academic defense, re-imagined through the lens of a Japanese-inspired editorial zine. The aesthetic is "Academic Noir"—combining the rigor of a thesis with the expressive, raw energy of a self-published manifesto.

The brand personality is authoritative yet rebellious, academic yet visceral. It avoids the polished, sterile nature of modern SaaS in favor of a "printed matter" feel. The emotional response should be one of focused urgency and tactile quality. 

The style utilizes **Editorial Minimalism** with a **Brutalist-Light** structure. Key characteristics include:
- **Asymmetric Balance:** Intentional imbalance to create visual tension and interest.
- **Ink-on-Paper:** UI elements should look like they are printed or stamped, not rendered.
- **Annotated Experience:** Digital interactions are softened by "human" elements like handwritten notes and rough sketches.

## Colors
The palette is restricted and high-impact, mimicking the limitations of a two-color risograph or traditional offset printing.

- **Warm White (#FFFDF8):** The primary canvas, providing a breathable, non-glare academic background.
- **Off White (#F7F3EA):** Used for subtle sectioning, secondary backgrounds, or paper-like layering.
- **Deep Red/Burgundy (#8B1E2D):** The color of authority, used for primary headers, critical actions, and structural lines.
- **Bright Accent Red (#D92D3F):** Used sparingly for highlights, alerts, and "ink" annotations that need to pop.
- **Ink Black (#171717):** Purely for high-legibility body text and grounding structural elements.

Avoid gradients. Use solid blocks of color or thin, deliberate strokes.

## Typography
Typography is the core of this design system. It balances the timeless elegance of a serif with the functional clarity of a modern sans-serif.

- **Headlines:** Use **Playfair Display**. It should feel massive and unmissable. High contrast between thick and thin strokes reflects the "Final Boss" theme.
- **Body & UI:** Use **Manrope**. It provides a neutral, grounding force that ensures the UI remains functional and readable amidst the editorial flourishes.
- **Annotations:** While a true handwriting font is preferred for assets, **Bricolage Grotesque** (italicized) serves as the digital proxy for "marginalia"—notes written in the margins. Use this for tooltips, side-comments, or editorial asides.
- **Vertical Type:** In keeping with Japanese-inspired layouts, consider using vertical text for sidebars or decorative labels in `label-caps`.

## Layout & Spacing
The layout philosophy is based on a **Modular Grid** that allows for intentional asymmetry. 

- **The Grid:** A 12-column grid is used, but content should rarely span it perfectly. Use "broken" layouts where images or text blocks overlap column gutters.
- **Asymmetry:** Shift the main content container slightly to the left or right, leaving a wide margin (1/3 of the screen) for "Marginalia"—annotations and secondary data.
- **Large Editorial Numbers:** Use the primary burgundy for oversized section numbers (e.g., "01", "02") that sit behind or adjacent to text blocks.
- **White Space:** Space is not "empty"; it is a structural element. Avoid crowding. Let paragraphs breathe with generous line-height and wide margins.

## Elevation & Depth
This design system rejects digital shadows and blurs. Depth is achieved through **Stacking and Contrast**:

- **Tonal Layering:** Use `Off White` surfaces on top of `Warm White` backgrounds to define different functional areas.
- **Hard Borders:** If a container is needed, use a 1px or 2px solid `Ink Black` or `Deep Red` border. No soft shadows.
- **Overlapping:** Elements (like images or pull-quotes) should physically overlap other containers to create a "collage" effect.
- **Z-Index Labels:** Use small "tabs" or labels that sit on the edge of containers to indicate hierarchy, rather than using elevation.

## Shapes
The shape language is **Sharp and Geometric**. 

- **Corners:** Everything is square (0px radius). This reinforces the "printed paper" and "cut-out" aesthetic.
- **Dividers:** Use horizontal and vertical lines of varying weights (0.5pt to 4pt). A thick red line can act as a primary separator.
- **Doodle Accents:** Incorporate hand-drawn SVG elements (circles around words, arrows pointing to text, underlines) in `Bright Accent Red` to break the geometric rigidity.

## Components
- **Buttons:** Rectangular with a 1px solid border. The "Primary" state is a solid `Deep Red` fill with `Warm White` text. No rounded corners. The "Hover" state should trigger a slight offset (like a misaligned print) or a solid color inversion.
- **Input Fields:** A simple bottom-border only, using `Ink Black`. Labels should be in `label-caps` placed above the line.
- **Cards:** No background shadow. Use a 1px border or a slight color shift to `Off White`. Use asymmetric padding (e.g., more padding on the bottom than the top).
- **Chips/Labels:** Solid `Deep Red` blocks with white text, or `Warm White` blocks with a red border. They should look like small stamped labels.
- **Lists:** Use large, serifed numbers for ordered lists. Unordered lists should use small square "bullets" or hand-drawn "X" marks.
- **Annotations:** Small text snippets that appear to be "taped" or "stapled" to the UI, using the `annotation` typography style and a slight rotation (1-2 degrees).