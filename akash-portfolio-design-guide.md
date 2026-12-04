# Akash --- Personal Game Developer Portfolio

## Visual Design System & Implementation Guide

**Purpose:** Keep the portfolio feeling like the curated personal
workspace of an independent game developer---not a game studio, agency,
or product landing page.

The work should lead. Branding should remain quiet, typography should be
clear, and visual effects should support the projects rather than
compete with them.

------------------------------------------------------------------------

## 1. Art Direction

### Core attributes

-   **Personal:** The site belongs to an individual developer. Use the
    name "Akash" as the primary identity.
-   **Editorial:** Use strong typography, generous spacing, restrained
    layouts, and concise writing.
-   **Craft-focused:** Let game screenshots, 3D renders, tools, and
    playable experiments provide the visual interest.
-   **Technical:** Small metadata labels can communicate engine,
    platform, tools, year, and project type.
-   **Understated:** Avoid agency-style slogans, sales language,
    oversized brand marks, client-logo walls, and unnecessary gradients.

### Design principles

1.  Show real work as early as possible.
2.  Use large images and renders, but keep surrounding UI quiet.
3.  Prefer a clear grid over decorative card treatments.
4.  Use motion sparingly and respect reduced-motion preferences.
5.  Keep layouts readable on small screens.
6.  Do not make every section look like a separate marketing landing
    page.

------------------------------------------------------------------------

## 2. Color Theme

Use a warm, near-black base rather than pure black. The palette should
feel like a dark creative workspace or an editorial design publication.

### Recommended palette

  -----------------------------------------------------------------------------
  Token                                               Hex Usage
  -------------------------- ---------------------------- ---------------------
  `--color-bg`                                  `#111210` Main page background

  `--color-surface`                             `#191A17` Cards, panels,
                                                          navigation surfaces

  `--color-surface-raised`                      `#22231F` Hover states, raised
                                                          panels

  `--color-border`                              `#34352F` Subtle borders and
                                                          dividers

  `--color-text`                                `#F1F0E9` Primary text

  `--color-text-muted`                          `#A5A59A` Secondary text and
                                                          descriptions

  `--color-text-subtle`                         `#77786F` Metadata, timestamps,
                                                          captions

  `--color-accent`                              `#C5F36A` Primary accent,
                                                          active states, small
                                                          highlights

  `--color-accent-hover`                        `#D5FF83` Accent hover state

  `--color-accent-ink`                          `#171A10` Text/icons placed on
                                                          accent backgrounds
  -----------------------------------------------------------------------------

### Color usage rules

-   Keep approximately 80--90% of the interface neutral.
-   Use the lime accent for links, active filters, small indicators, and
    occasional calls to action.
-   Do not use the accent as a large page background.
-   Avoid giving every project category its own bright color.
-   Keep borders subtle; use spacing and contrast to define sections
    before adding boxes.
-   Maintain accessible text contrast. Do not use the subtle text token
    for important body copy.

### Optional alternate accent

If the lime feels too playful, use a muted burnt orange such as
`#E59A63`. Choose one accent for the whole site; do not mix both as
equal primary accents.

### CSS variables

``` css
:root {
  color-scheme: dark;

  --color-bg: #111210;
  --color-surface: #191A17;
  --color-surface-raised: #22231F;
  --color-border: #34352F;

  --color-text: #F1F0E9;
  --color-text-muted: #A5A59A;
  --color-text-subtle: #77786F;

  --color-accent: #C5F36A;
  --color-accent-hover: #D5FF83;
  --color-accent-ink: #171A10;
}
```

------------------------------------------------------------------------

## 3. Typography

Typography should feel modern, neutral, and functional. Use one
sans-serif family for most content and a monospace family for technical
metadata.

### Recommended font pairing

**Primary: Manrope** - Use for headings, navigation, paragraphs,
buttons, and project titles. - It has a contemporary geometric feel
without looking overly futuristic.

**Monospace: IBM Plex Mono** - Use for tags, project metadata, category
labels, dates, technical specs, and small interface annotations.

Suggested Google Fonts import:

``` css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --font-sans: 'Manrope', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}
```

### Type scale

  Element           Desktop guidance                 Weight
  ----------------- ---------------------------- ----------
  Hero heading      `clamp(2.8rem, 7vw, 6rem)`     600--700
  Section heading   `2rem–3rem`                         600
  Project title     `1.25rem–2rem`                      600
  Body copy         `0.95rem–1.05rem`                   400
  Navigation        `0.85rem–0.95rem`                   500
  Metadata          `0.68rem–0.78rem`              400--500

### Typography rules

-   Use sentence case rather than all caps for major headings.
-   Use uppercase sparingly for short metadata labels.
-   Keep paragraph line length around 55--75 characters.
-   Use a comfortable body line-height around `1.6`.
-   Use tighter line-height for large headings, around `1.05–1.15`.
-   Avoid using more than two font families.

------------------------------------------------------------------------

## 4. Layout and Spacing

### Page width

-   Main content maximum width: `1200–1320px`.
-   Text-heavy content maximum width: `680–760px`.
-   Center the content with consistent side padding.
-   Desktop side padding: `40–64px`.
-   Tablet side padding: `28–36px`.
-   Mobile side padding: `18–22px`.

### Spacing scale

Use a consistent spacing system based on multiples of four:

  Token          Value Typical use
  ------------ ------- -------------------------------
  `space-1`        4px Tiny icon/text gaps
  `space-2`        8px Compact control gaps
  `space-3`       12px Small component spacing
  `space-4`       16px Standard component spacing
  `space-6`       24px Card and content spacing
  `space-8`       32px Subsection spacing
  `space-12`      48px Section internal spacing
  `space-16`      64px Large section spacing
  `space-24`      96px Major page section separation

### Grid

-   Use a 12-column grid on wide desktop layouts where useful.
-   Project galleries can use two or three columns depending on image
    proportions.
-   Use consistent image ratios within a collection.
-   Let selected featured projects span more columns for editorial
    variation.
-   On mobile, collapse to one column unless a compact two-column
    thumbnail layout remains genuinely readable.

### Corners and borders

-   Use modest corner radii: generally `8–14px`.
-   Avoid excessive pill-shaped cards.
-   Use thin, low-contrast borders.
-   Prefer square or subtly rounded image frames over heavily rounded
    containers.

------------------------------------------------------------------------

## 5. Navigation and Page Structure

### Main navigation

Keep the primary navigation short:

-   Home
-   Work
-   3D Art
-   Playground
-   About

Contact can appear as a small navigation link and in the footer.

### Homepage order

1.  Minimal header and personal identity.
2.  Short introduction: name, role, and one-sentence description.
3.  Selected work.
4.  A small 3D art feature.
5.  Playground or experiments feature.
6.  Brief about section.
7.  Contact and social links.

Do not force visitors to read a long introduction before they can see
the work.

### Work categories

Organize projects into these collections:

-   **Games:** Android, itch.io, Steam, prototypes.
-   **Tools & Assets:** Unity Asset Store products, editor tools,
    procedural systems.
-   **3D Art:** Vehicles, props, environments, materials, textures.
-   **Experiments:** Browser demos, shaders, physics tests, technical
    prototypes.

A project may have multiple tags, but keep its primary collection clear.

------------------------------------------------------------------------

## 6. Project Presentation

Every substantial project should have a dedicated detail page or
expanded case-study view.

### Recommended project page structure

1.  Project title and short description.
2.  Hero image, trailer, or gameplay capture.
3.  Project metadata: type, platform, engine, tools, year, and status.
4.  Overview and design goals.
5.  Personal contribution and responsibilities.
6.  Screenshots, video, and relevant development visuals.
7.  Technical challenges and solutions.
8.  Links to play, download, purchase, or read documentation.

### Writing style

-   Use first person when explaining personal contributions.
-   Be specific about what was built.
-   Distinguish personal work from team work.
-   Prefer concise explanations over marketing claims.
-   Do not claim a project is released, featured, or commercially
    successful unless that is accurate.

### Project statuses

Use plain text labels such as: - Released - In development - Prototype -
Experiment - Archived

Avoid prominent colored badges unless status is important to the
visitor.

------------------------------------------------------------------------

## 7. 3D Art Gallery and Model Viewer

The 3D gallery should feel like a curated digital art exhibition.
Thumbnails should load quickly; detailed 3D models should load only when
opened.

### Gallery thumbnails

-   Use consistent studio lighting and camera angles.
-   Prefer a neutral cyclorama background.
-   Keep the subject large enough to read at thumbnail size.
-   Use a consistent crop and aspect ratio within each collection.
-   Provide a static image fallback for every model.

### Interactive viewer

Recommended capabilities: - Orbit and zoom. - Full-screen mode. - Reset
camera. - A few predefined camera views. - Optional wireframe mode. -
Optional model information panel. - Optional automatic slow rotation
when idle.

### Rendering direction

-   Use a curved cyclorama floor and wall rather than a visible corner.
-   Use a large soft key light, a restrained fill, and a subtle rim
    light.
-   Add a soft contact shadow beneath the asset.
-   Use PBR materials with sensible roughness and metalness.
-   Avoid overexposed highlights and overly reflective floors.
-   Keep the background and lighting consistent across assets so the
    collection feels cohesive.

### Technical recommendations

-   Model format: GLB/GLTF.
-   Rendering: Three.js or React Three Fiber.
-   Controls: OrbitControls or Drei controls.
-   Compression: Draco or Meshopt where appropriate.
-   Textures: use appropriately sized compressed textures.
-   Loading: lazy-load models only when a viewer is opened.
-   Performance: dispose of geometries, materials, and textures when
    viewers unmount.
-   Accessibility: provide a useful image fallback and
    keyboard-accessible viewer controls.

------------------------------------------------------------------------

## 8. Playground and Playable Demos

The Playground is for small interactive experiments, not only complete
games.

Possible entries: - Three.js model configurator. - Physics
experiments. - Procedural environment demos. - Shader experiments. -
Small gameplay prototypes. - Web builds of selected game mechanics.

### Demo presentation

Each demo should include: - A clear title. - A one-sentence
explanation. - Controls or interaction instructions. - A launch or play
action. - A fallback screenshot or video. - A note if the demo requires
a powerful device or desktop browser.

Do not automatically start audio or heavy simulations. Let visitors
choose to launch the experience.

For Unity or Unreal projects, use browser builds only when the
experience performs well. Otherwise, provide a downloadable build or an
external project page.

------------------------------------------------------------------------

## 9. Motion and Interaction

Motion should make the site feel responsive, not distract from the
content.

### Good uses

-   Subtle opacity and vertical movement on section entry.
-   Small image scale changes on hover.
-   Underline or accent transitions on links.
-   Smooth filter changes.
-   Gentle viewer transitions.
-   Short page transitions where they improve continuity.

### Avoid

-   Constant background animation.
-   Large cursor-following effects.
-   Scroll-jacking.
-   Long intro animations.
-   Excessive parallax.
-   Animations that delay access to project content.

Use short transitions, typically `150–300ms`, with easing that feels
natural.

Respect `prefers-reduced-motion` and ensure all important content
remains accessible without animation.

------------------------------------------------------------------------

## 10. Responsive Behavior

### Desktop

-   Use spacious layouts and larger project imagery.
-   Allow featured projects to use asymmetric grid spans.
-   Give the 3D viewer room for controls and model inspection.

### Tablet

-   Reduce grid columns and section spacing.
-   Keep navigation visible and uncluttered.
-   Avoid squeezing metadata into narrow rows.

### Mobile

-   Use a compact navigation menu.
-   Stack project details and media vertically.
-   Keep body text comfortably readable.
-   Make controls touch-friendly, with approximately 44px minimum
    targets.
-   Provide a clear way to exit full-screen viewers.
-   Do not load large 3D assets until requested.
-   Ensure playable demos have a mobile-friendly fallback if they do not
    support touch.

------------------------------------------------------------------------

## 11. Accessibility and Performance

### Accessibility

-   Use semantic HTML landmarks and heading order.
-   Give meaningful images descriptive alt text.
-   Use visible keyboard focus states.
-   Ensure links and buttons have clear labels.
-   Do not communicate status through color alone.
-   Maintain readable contrast.
-   Support reduced motion.
-   Make navigation and viewer controls keyboard accessible.

### Performance

-   Use responsive images and modern formats such as AVIF or WebP.
-   Lazy-load below-the-fold images.
-   Lazy-load 3D models and playable demos.
-   Set image dimensions or aspect ratios to prevent layout shifts.
-   Compress videos and use poster images.
-   Avoid loading multiple WebGL canvases simultaneously.
-   Test on mid-range Android devices and slower connections.
-   Keep the homepage useful even if WebGL is unavailable.

------------------------------------------------------------------------

## 12. Content and Brand Rules

### Identity

-   Primary identity: **Akash**
-   Descriptor: **Game Developer · 3D Artist**
-   Optional small signature: **Vector3z**
-   The portfolio should remain a personal portfolio even if Vector3z is
    used as a creator label.

### Voice

Use a direct, thoughtful, maker-oriented voice.

Good: - "A procedural road creation tool for Unity." - "A mobile puzzle
game built around rotating railway tiles." - "A collection of stylized
vehicle models and rendering experiments."

Avoid: - "We are a world-class creative studio." - "Revolutionizing the
future of gaming." - "Your one-stop destination for innovative
solutions."

### Social links

Include only profiles that are maintained and relevant, such as: -
GitHub - LinkedIn - ArtStation - itch.io - Unity Asset Store publisher
page - Steam developer page, when available

------------------------------------------------------------------------

## 13. Suggested CSS Foundation

``` css
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background: var(--color-bg);
}

body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.container {
  width: min(100% - 48px, 1280px);
  margin-inline: auto;
}

.section {
  padding-block: clamp(64px, 9vw, 120px);
}

.eyebrow,
.metadata {
  color: var(--color-text-subtle);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

a {
  color: inherit;
  text-decoration: none;
}

a:hover {
  color: var(--color-accent);
}

:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 4px;
}

@media (max-width: 640px) {
  .container {
    width: min(100% - 36px, 1280px);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

------------------------------------------------------------------------

## 14. Final Design Checklist

Before considering a page complete, verify:

-   [ ] The site clearly feels like an individual's portfolio.
-   [ ] The visitor can see real projects quickly.
-   [ ] The neutral palette remains dominant.
-   [ ] Only one primary accent color is used.
-   [ ] Typography is consistent across all sections.
-   [ ] Project images use consistent, intentional crops.
-   [ ] Every major project has useful details and links.
-   [ ] 3D models load on demand and have static fallbacks.
-   [ ] Playable demos explain their controls.
-   [ ] Mobile layouts are designed, not merely compressed.
-   [ ] Keyboard navigation and reduced motion are supported.
-   [ ] The site remains useful when WebGL is unavailable.
-   [ ] No placeholder content or broken social links remain.

**The intended impression:** a thoughtful independent developer with a
range of shipped games, useful tools, strong 3D craft, and a curiosity
for interactive technology. The interface should frame that work---not
compete with it.
