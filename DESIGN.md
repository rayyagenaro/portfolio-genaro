# Portfolio Genaro Design System

## Direction
Dark editorial technology portfolio. Upright grotesque headlines, graphite surfaces, and a vermilion accent for actions and navigation.

## Typography
- Display: Bricolage Grotesque, with upright styles and contrasting weights for the two lines of the hero name
- Body: Geist
- Data and labels: Geist Mono
- Display: 30–70px on mobile, up to 71px for the desktop hero
- Body: 16-18px, 1.65 line-height, maximum 65 characters

## Color
- Background: graphite `#151719`
- Surface: `#1B1D1F`
- Elevated surface: `#242627`
- Foreground and contact panel: bone `#F1EBDD`
- Secondary text: `#D4CABC`
- Muted text: `#AAA194`
- Accent: vermilion `#FF754D`, paired with graphite text on filled controls
- Border: `#413E38`

## Layout
- Maximum width: 1180px
- Mobile gutter: 20px; desktop gutter: 32px
- Hero: compact, left-aligned introduction with a standalone formal portrait, UmrahYuk’s usability score, and a text link to the case study.
- Experience: vertical editorial records
- About follows the hero, then Experience and Projects. The interactive preview opens Projects, with UmrahYuk selected first. The four additional projects use a two-column summary grid on desktop and one column on mobile, with optional detail disclosures.
- Project visuals use real mockups of the interfaces.
- Supporting content: compact lists and asymmetric grids
- About: the thesis defense photo leads at full width with two smaller supporting portraits beneath it
- Leadership: documentary photography paired directly with each verified event record
- Projects: five case studies followed by a GitHub archive link
- UmrahYuk has a standalone case study with a keyboard-accessible screenshot viewer and a link to the full-size image.
- Skills: compact labeled chips use verified software brand marks only; conceptual capabilities remain typographic
- Interface chrome: native controls and restrained text links replace generic component-library and icon-heavy patterns
- Spacing: a shared 8px-based token scale controls primary gaps and padding
- Content hierarchy: descriptive titles stand alone without decorative numbering, field-note labels, or organization badges

## Imagery
- Real photographs only; keep natural color and visible event context
- The About photo hierarchy uses one large academic photo and two smaller candid crops.
- Leadership photographs use descriptive alt text and preserve identifying event signage where possible
- Use restrained borders and captions instead of decorative overlays

## Motion
- CSS transitions use `cubic-bezier(0.16, 1, 0.3, 1)`
- Only transform and opacity animate
- Motion disabled under `prefers-reduced-motion`
- The preview plane tilts slightly with mouse movement and resets when the pointer leaves. Switching projects animates the selected mockup and keeps the layout stable. Touch users select projects with buttons.

## Project bans
- No fabricated links, screenshots, metrics, or profile imagery
- No gradients in headline text
- No centered hero
- No three equal feature cards
- No `h-screen`
- No emoji icons
- No skill percentages

## Accessibility floor
- WCAG AA contrast for all body text
- 44px minimum touch targets
- Visible focus rings
- Semantic headings and landmarks
- Sticky navigation never covers anchor targets

## Last updated
2026-09-15 - Initial portfolio build from CV and PRD.
2026-09-15 - Added distinct project artwork, proof strip, layered surfaces, and refined motion.
2026-09-16 - Added documentary event photography and a four-frame personal portrait story.
2026-09-16 - Replaced project diagrams with real mockups, added verified links, and moved the formal portrait into the hero.
2026-09-16 - Promoted all five projects to full case studies, enlarged the hero portrait, and added HRD documentation.
2026-09-16 - Added software brand marks and consistent capability icons to the skills section.
2026-09-16 - Removed unused Shadcn UI, Lucide decoration, glass blur, status badges, colored card borders, and normalized primary spacing.
2026-09-16 - Removed decorative indexing across sections and records, merged roles with organizations, and added the PMO HMSI award.
2026-12-15 - Shortened the hero, removed the orbit and counter strip, and moved UmrahYuk and the other projects directly below the introduction.
2026-12-15 - Applied graphite, bone, and vermilion with Instrument Serif display type. Restored About before Experience and Projects, with a direct UmrahYuk preview in the hero.
2026-12-15 - Replaced the italic display face with upright Bricolage Grotesque and added a three-project preview with pointer-controlled 3D depth.
2026-12-15 - Integrated the Tevy CC0 laptop into the UmrahYuk preview. The model maps the original preference-form screenshot to its screen with an emissive material. Added individual case studies and reflections for all five projects.
2026-12-15 - Opened case studies from the homepage in native dialogs with a sticky close button. Shareable routes use the same content.
