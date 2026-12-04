---
name: Brandkeel
description: A co-builder for small consumer brands, drawn as a sea chart. Grow steady. Get valued.
colors:
  chart-navy: "#0B2545"
  signal-teal: "#13A89E"
  deep-water-teal: "#0E7C74"
  beacon-sand: "#E9B44C"
  aground-amber: "#9A5B00"
  chart-paper: "#F6F9FA"
  plate-white: "#FCFEFE"
  survey-slate: "#3F4A5A"
  sounding-rule: "#C7D3DC"
  depth-rule: "#9FB0BF"
  deep-tint: "#E3EFF3"
  mid-tint: "#CBE4EB"
  shoal-tint: "#A6D9D2"
  drying-sand: "#F0DBA6"
  coastline-ochre: "#B88A2E"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(48px, 6.4vw, 92px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 58px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(21px, 1.8vw, 25px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(44px, 4.4vw, 60px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"tnum\" 1"
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.4vw, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
  sounding:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
spacing:
  gap-sm: "12px"
  gap-md: "24px"
  gap-lg: "48px"
  page-x: "max(5vw, 18px)"
  band-y: "clamp(72px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.chart-navy}"
    textColor: "{colors.plate-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.deep-water-teal}"
  button-secondary:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.chart-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.mid-tint}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.chart-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.plate-white}"
  cartouche:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.chart-navy}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 3vw, 40px)"
  soundings-panel:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.chart-navy}"
    rounded: "{rounded.none}"
    padding: "26px 26px 22px"
  ruled-row:
    textColor: "{colors.chart-navy}"
    padding: "24px 0"
  ruled-row-hover:
    backgroundColor: "{colors.deep-tint}"
  ruled-row-built:
    backgroundColor: "{colors.chart-navy}"
    textColor: "{colors.plate-white}"
  chip-flag:
    backgroundColor: "{colors.beacon-sand}"
    textColor: "{colors.chart-navy}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  nav-link:
    textColor: "{colors.survey-slate}"
  nav-link-hover:
    textColor: "{colors.chart-navy}"
---

# Design System: Brandkeel

## Overview

**Creative North Star: "The Sounding Chart"**

Brandkeel is drawn as an Admiralty sea chart. What decides whether a brand runs aground lies under the waterline, so every surface shows depths, not slogans: a pale chart paper ground, fine navy linework, tinted shallows, italic serif soundings, and square cartouche plates that hold the words. The page reads like a survey sheet you can work on, not a brochure you scroll past.

Density is calm and measured. Large Space Grotesk headlines carry one promise per band; Inter carries the explanation; Source Serif 4 italic is the hydrographer's hand, reserved for values, captions, sources and the "what you get" voice. Structure comes from ruled lines of three weights and from the graduated black-and-white neatline that frames the hero and splits sections. Nothing floats, nothing is rounded, nothing casts a shadow.

Colour is chart colour. Deep water is left near-white, shallows step through pale blue and teal tints, drying land is sand buff with an ochre coastline. Navy is the ink. Teal is the brand's signal and the safe-water reading; sand marks shoals and the one thing to notice; amber is the aground warning. The system rejects the consultancy template of a split hero over three icon cards.

**Key Characteristics:**
- Chart paper ground (#F6F9FA) with navy ink; deep water stays white, shallows are tinted.
- Square corners everywhere (0px); frames are drawn with 1px, 1.5px and 2px navy or grey-blue rules.
- Ruled tables and a single framed grid instead of separate cards.
- Graduated neatline borders as section dividers and the hero frame.
- Italic serif "soundings" for every value, caption and source.
- Inline SVG chart marks (diamond bullets, buoys, compass rose, scale bar) instead of icon glyphs.
- A live canvas chart that re-contours when the visitor's numbers change.

## Colors

A hydrographic palette: one navy ink, a teal signal, a sand beacon, and a ramp of water and land tints taken straight from a printed chart.

### Primary
- **Chart Navy** (chart-navy): The ink of the whole system. Headings, body text, every structural rule, the solid primary button, the neatline blocks, the vessel and course line on the chart. Brand commitment, fixed.

### Secondary
- **Signal Teal** (signal-teal): The brand teal. Used as a mark, never as text: the wordmark underline, the boat's waterline stripe, the waterline in the section profile, buoys, the compass needle, and the caret. Brand commitment, fixed.
- **Deep-Water Teal** (deep-water-teal): The text-safe teal (about 5:1 on plate white). Slider readouts, "when" captions, the CV terms, the "clears the keel" figure, diamond bullets, and the primary button's hover fill.

### Tertiary
- **Beacon Sand** (beacon-sand): The brand sand. Marks shoals shallower than the keel, the part of the seabed above the draft line, the "Places open now" flag, the compass hub, text selection. Always carries navy text or a navy stroke. Brand commitment, fixed.
- **Aground Amber** (aground-amber): The warning ink (about 5.1:1 on chart paper). The aground status line, shoal depth readings, warning case figures, and the pressed state of the real-example control. Only appears when something is touching bottom.

### Neutral
- **Chart Paper** (chart-paper): The page ground and the deepest water on the chart.
- **Plate White** (plate-white): The fill of cartouches, panels, the pricing frame, the profile inset, and the white blocks of the neatline. Slightly brighter than paper so plates lift without shadow.
- **Survey Slate** (survey-slate): Secondary text: leads, descriptions, captions, nav links, column heads.
- **Sounding Rule** (sounding-rule): The thin 1px row dividers inside ruled tables, grids and lists.
- **Depth Rule** (depth-rule): The ghost button border and the scrollbar thumb.
- **Deep Tint** (deep-tint): The 5–10 m water band; row hover, the closing band, video frames and the profile's water.
- **Mid Tint** (mid-tint): The 2–5 m water band; secondary button hover and the highlighted Founding 10 price column.
- **Shoal Tint** (shoal-tint): The 0–2 m water band; the filled part of a slider track.
- **Drying Sand** (drying-sand): Land on the chart and the seabed in the profile.
- **Coastline Ochre** (coastline-ochre): The zero-depth contour and the seabed hatch.

### Named Rules
**The Chart Colour Rule.** Water tints mean depth. Deep Tint, Mid Tint and Shoal Tint step in that order from deep to shallow; never use a lighter tint to mean "more" of something that is not depth or calm.

**The Signal Is Not Text Rule.** Signal Teal is a mark colour (about 2.8:1 on paper). Any teal word or number uses Deep-Water Teal.

**The Shoal Rule.** Beacon Sand and Aground Amber appear only where something is shallow, at risk or needs attention now. One flag per screen, not a decoration.

## Typography

**Display Font:** Space Grotesk (with system-ui, sans-serif)
**Body Font:** Inter (with system-ui, sans-serif)
**Sounding Font:** Source Serif 4 italic (with Georgia, serif)

**Character:** The brand pair is fixed: Space Grotesk's engineered, slightly nautical-instrument geometry for headlines, numbers and controls; Inter for plain reading. Source Serif 4 italic is the chart's hand-lettered voice, the soundings and hydrographic notes.

### Hierarchy
- **Display** (700, clamp(48px, 6.4vw, 92px), 1.02, -0.03em): The one hero headline inside the title cartouche. Drops to 44px on phones.
- **Headline** (700, clamp(34px, 4.2vw, 58px), 1.02, -0.03em): One per band, balanced wrapping. The closing band uses a larger clamp(42px, 5.6vw, 80px).
- **Title** (700, clamp(21px, 1.8vw, 25px), 1.2, -0.015em): Row names in ruled tables, route legs, audience names.
- **Figure** (700, clamp(44px, 4.4vw, 60px), 1, -0.04em): Prices, the 64px keel-test score, sourced statistics (30–44px). Numbers are always Space Grotesk.
- **Body** (400, 17px, 1.6): Inter with tabular numerals site-wide. Descriptions cap near 40em.
- **Lead** (400, clamp(17px, 1.4vw, 19px), 1.6): Survey Slate, max 36em, under headlines.
- **Label** (500, 16px, 1): Space Grotesk for buttons, the live status line, verdicts, FAQ questions, price names. Nav links and small captions run Inter at 14–15px.
- **Sounding** (Source Serif 4 italic, 400 or 600, 14–17px): Values, captions, "what you get", sources, the scale-bar legend, and every label drawn on the chart canvas.

### Named Rules
**The Soundings Rule.** Italic serif is for readings and notes, never for headlines or buttons. If it is a value, a caption or a source, it is a sounding.

**The Sentence-Case Rule.** No uppercase tracked labels. Every heading, label and control is sentence case.

## Layout

A full-bleed live chart canvas opens the page inside a graduated neatline frame (9px blocks, 36px repeat, inset 10px). On desktop the hero is a two-column grid: content column plus a fixed 380px soundings panel spanning three rows (cartouche, open sea, section profile), max 1400px wide, about one viewport tall. Below the hero, content sits in a 1240px wrap with page gutters of max(5vw, 18px) and band padding of clamp(72px, 9vw, 128px). Section heads cap at 48em with clamp(40px, 5vw, 64px) below.

Sections are separated by full-width neatlines (12px tall, 48px blocks; a thin 8px, 24px-block variant before the FAQ). Inner layouts use asymmetric fractional grids: 3/5/4 for the areas table, 5/7 splits for founder and FAQ, four equal tide-table columns for pricing, three route legs. Gaps step 12, 24 and 48px.

Breakpoints: at 1080px the hero collapses to one column and pricing goes to two columns; at 760px every grid goes single-column, the route line turns vertical, the neatline frame thins to 6px, and the hero reorders to cartouche, panel, profile, lead. Tabular numerals and `min-width:0` grid tracks keep figures from overflowing.

## Elevation & Depth

The system is flat. Depth is shown, not simulated: by water tints on the chart, by plate white sitting on chart paper, and by rule weight. There are no drop shadows. The canvas moves at a slower scroll speed (0.18 parallax) so the sea sits below the plates, and the parallax is removed under reduced motion.

### Shadow Vocabulary
- **Cartouche double rule** (`box-shadow: 0 0 0 6px #FCFEFE, 0 0 0 7.5px #0B2545`): A zero-offset second frame line around the title cartouche, as on a printed chart title block. It is a border, not a lift.

### Named Rules
**The Flat Sea Rule.** No blurred or offset shadows. A surface is raised only by being plate white on paper and by a heavier rule.

**The Three-Weight Line Rule.** 2px navy frames interactive or primary containers (buttons, cartouche, panel, pricing grid, table tops); 1.5px navy draws chart furniture (nav base, hero base, profile inset, video frames, neatlines); 1px Sounding Rule divides rows.

## Shapes

Every corner is square (0px). Form language comes from the chart: rectangles and rules, diamonds (the slider thumb and list bullets are squares rotated 45°), a chevron drawn from two borders, triangular buoys, and the compass rose. The graduated neatline (alternating navy and white blocks) is the signature edge. The wordmark's teal underline dipping into a V under "keel" is the one deliberate angle in the brand mark.

## Components

### Buttons
Cartouche plates: square, heavy-framed, confident.
- **Shape:** Square corners (0px), 2px navy frame, 52px tall (44px in the nav), 24px side padding, 12px gap to an inline arrow.
- **Primary:** Chart Navy fill with Plate White Space Grotesk 500 16px text. One per view, always "Book a free consultation" or "Book a free call".
- **Hover / Focus:** Fill shifts to Deep-Water Teal (border follows) over 0.2s; the trailing arrow slides 4px right over 0.25s. Focus is a 2px outline offset 3px.
- **Secondary:** Plate White fill, navy text and frame; hover fills Mid Tint.
- **Ghost:** Transparent with a Depth Rule frame; hover returns the navy frame and a Plate White fill. Used for the LinkedIn alternative only.

### Chips
- **Style:** The "Places open now" flag: Beacon Sand fill, navy Space Grotesk 500 14px, 4px 10px padding, square. One per page.

### Cards / Containers
There are no cards. Content lives in ruled tables and framed grids.
- **Corner Style:** Square (0px).
- **Background:** Plate White for plates (cartouche, soundings panel, pricing frame, profile inset); Chart Paper for open tables.
- **Shadow Strategy:** None; see Elevation & Depth.
- **Border:** A 2px navy top rule opens each ruled table; rows divide with 1px Sounding Rule; the pricing grid is one 2px frame with 1px internal column rules.
- **Internal Padding:** Rows 24px vertical; plates 26–40px.

### Inputs / Fields
- **Style:** Range sliders only. The track is an 8px bar with a 1.5px navy frame, tick marks every 10%, Shoal Tint fill up to the value over Deep Tint. The thumb is a navy diamond (22px square rotated 45°) with a 3px white inner border and navy outline.
- **Focus:** The thumb fills Signal Teal.
- **Readout:** Each label carries a live italic serif value in Deep-Water Teal.

### Navigation
- **Style:** Sticky bar on 94% Chart Paper with a 1.5px navy base rule. Wordmark left; Inter 15px Survey Slate links with 28px gaps that turn navy and underline on hover; a compact solid primary button at the end.
- **Mobile:** Below 1080px the text links hide and only the wordmark and the booking button stay.

### Wordmark
Lowercase "brandkeel" in Space Grotesk 700 at 22px, -0.03em, with a Signal Teal underline (2.4px, round caps) that dips into a V under "keel". Brand commitment, fixed: never retype it in another face, never recolour the underline, never drop the V.

### Ruled Table
The areas, cases and CV lists. A 2px navy top rule, 1px row rules, asymmetric fractional columns, title in Space Grotesk, description in slate, the outcome in italic serif. Rows tint to Deep Tint on hover (0.25s). The "Built for you" row inverts to a navy band with pale blue-grey text, setting the project offer apart.

### Neatline
The graduated border: a 1.5px navy frame filled with alternating navy and white blocks (48px blocks at 12px tall between sections; 24px at 8px for the thin variant; 36px at 9px around the hero). It frames and divides; it never holds content.

### Live Chart and Section Profile
The signature. The hero canvas contours the visitor's four soundings with marching squares at 0, 2, 5, 10 and 20 m (ochre coast, navy lines fading with depth), labels soundings in italic serif, and draws a dashed course A–B with leader-lined shoal labels. After each change, the previous 3 m contour lingers as a dashed teal line and fades over 1.4s. Below it, the section-profile inset shows the seabed, the 3 m keel line, the boat, and a live status line in Space Grotesk 500 (teal figure when clear, amber when aground).

### Tide-Table Pricing
Four equal columns in one 2px frame: plan name, figure price, italic serif term, diamond-bulleted list. The open offer is filled Mid Tint with the sand flag. Only values change between columns.

## Do's and Don'ts

### Do:
- **Do** keep every corner square (0px) and draw structure with the three rule weights (2px, 1.5px, 1px).
- **Do** put values, captions, sources and "what you get" lines in Source Serif 4 italic.
- **Do** use Deep-Water Teal (#0E7C74) for any teal text and for focus rings on new surfaces; keep Signal Teal for marks.
- **Do** separate major sections with a neatline, and open every list with a 2px navy top rule.
- **Do** draw icons and markers as inline SVG chart marks: diamonds, buoys, the compass rose, the scale bar.
- **Do** keep the wordmark, the navy/teal/sand palette and the Space Grotesk + Inter pair exactly as recorded.
- **Do** honour reduced motion: no parallax, no fades, no transitions.

### Don't:
- **Don't** round corners or add blurred or offset drop shadows.
- **Don't** build rows of separate floating cards or icon cards; use a ruled table or one framed grid.
- **Don't** set teal words in Signal Teal (#13A89E); it fails text contrast.
- **Don't** use Beacon Sand or Aground Amber as decoration; they mean shallow, at risk, or act now.
- **Don't** add uppercase tracked kicker labels above headings.
- **Don't** use emoji or icon-font glyphs.
