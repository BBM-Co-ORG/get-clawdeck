---
name: ClawDeck Website
description: A calm working space for shared briefs, reviewed drafts and human decisions.
colors:
  blue: "#006c81"
  blue-deep: "#004c60"
  yellow: "#ffe1bd"
  ink: "#0b3041"
  muted: "#48616c"
  line: "#cfdee3"
  wash: "#eff7f9"
  paper: "#ffffff"
  opening-ice: "#eff8fa"
  role-ice: "#d7eef2"
  selected-ice: "#ddf0f3"
  review-paper: "#fff4e7"
  review-ink: "#704020"
  handoff-orange: "#d95c21"
  mark-teal: "#007c91"
typography:
  display:
    fontFamily: "Anuphan, Manrope, sans-serif"
    fontSize: "clamp(45px,5vw,68px)"
    fontWeight: 650
    lineHeight: 1.13
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Anuphan, Manrope, sans-serif"
    fontSize: "clamp(30px,3.4vw,45px)"
    fontWeight: 650
    lineHeight: 1.22
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Anuphan, Manrope, sans-serif"
    fontSize: "21px"
    fontWeight: 650
    lineHeight: 1.4
  body:
    fontFamily: "Manrope, Anuphan, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Manrope, Anuphan, sans-serif"
    fontSize: "14px"
    fontWeight: 650
  disclosure:
    fontFamily: "Manrope, Anuphan, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  stage: "7px"
  action: "8px"
  disclosure: "10px"
  deliverable-frame: "12px"
spacing:
  compact: "12px"
  regular: "22px"
  broad: "28px"
  gutter: "clamp(22px,5vw,64px)"
  section: "64px"
  section-mobile: "42px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  button-warm:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  stage-selected:
    backgroundColor: "{colors.selected-ice}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stage}"
    padding: "8px 12px"
  deliverable:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "26px 26px 24px"
  review-note:
    backgroundColor: "{colors.review-paper}"
    textColor: "{colors.review-ink}"
    rounded: "{rounded.action}"
    padding: "14px 16px"
---

# Design System: ClawDeck Website

## Overview

**Creative North Star: "The Shared Workbench"**

A calm working space: ice-blue surfaces hold navy text, teal connects the shared work, and warm orange identifies a handoff or review detail. The geometric handoff mark gives the website a compact identity; the full mascot remains a legible editorial origin asset.

The system records the effective cascade in home.css for the homepage and credits page. It merges the authorized owner-first revision with the incumbent accessibility, product-truth and resource-coverage principles. Installed-app identity and legacy resource-page styling are outside this visual system. Thai copy leads with the owner's outcome in plain language, then supplies concrete proof and the next action. Mac describes the first available Public Preview, not the product's permanent platform boundary.

**Key Characteristics:**
- Ice-blue working surfaces and navy reading text.
- Readable Thai hierarchy with concrete owner outcomes.
- A corrected deliverable and reversible explicit stage selection.
- Flat surfaces, restrained borders and warm review details.

## Colors

The effective palette is cool and readable, with warm review details. Frontmatter is normative; legacy custom-property names `blue` and `yellow` now resolve to teal and pale peach, not the former cobalt and citron.

### Primary
- **Working Teal (`blue`)** connects links, heading emphasis and numbered steps.
- **Deep Teal (`blue-deep`)** remains the inherited dark collaboration token; it does not define the current white deliverable frame.

### Secondary
- **Warm Handoff (`yellow`)** supports warm action surfaces and text selection.
- **Handoff Orange** accents the folded corner of the geometric mark and a targeted example outline.
- **Mark Teal** identifies the document strokes inside the handoff mark.

### Neutral
- **Navy Ink / Muted** provide primary and supporting text.
- **Line / Paper / Wash** separate content through borders, white reading space and pale section fields.
- **Opening Ice / Role Ice / Selected Ice** distinguish the introduction, role strip and selected stage.
- **Review Paper / Review Ink** make the caught-error note readable and recognizable without making color its only explanation.

### Named Rules
**The Reading Surface Rule.** Keep reviewed content on white paper and use ice and teal to connect its surrounding work context.

## Typography

**Display Font:** Anuphan with Manrope and sans-serif fallbacks.
**Body Font:** Manrope with Anuphan and sans-serif fallbacks.

Warm Thai headings and restrained Latin text support quick comprehension. Variable heading weight is intentional. Plain Thai explains the owner outcome before setup or orchestration terminology.

### Hierarchy
- **Display:** the homepage fluid role becomes 56px below 1100px, then 46px with line-height 1.12 below 760px. Credits uses its own 40–64px fluid heading.
- **Headline:** the general fluid role serves sections; narrow section headings become 32px. Closing headings and origin headings have contextual sizes.
- **Title:** list headings generally use 21px; the deliverable uses 27px desktop and 26px mobile with line-height 1.35.
- **Body:** the page uses the frontmatter body role, with a maximum paragraph width of 70ch. The hero introduction is 18px desktop and 17px mobile. Supporting component text is generally 15px.
- **Label / Disclosure:** navigation is 14px desktop and 13px mobile; example provenance, limits and captions stay readable at 13px.

### Named Rules
**The Plain Outcome Rule.** Lead with what the owner can understand or decide, then show the mechanism and its evidence.

## Layout

The centered shell has a maximum width of 1200px and the fluid gutter token. General sections use 64px vertical padding, becoming 42px below 760px. The opening uses an asymmetric .9fr/1.1fr grid with a 60px gap; it reduces its gap below 1100px and stacks below 760px. The proof sheet stays beside the outcome on desktop and follows it on mobile.

Navigation wraps visibly, with resources in a native details disclosure. Stage controls sit below the paper as a horizontal row. Capabilities use a two-column media/disclosure composition and stack on mobile. Editorial resource and workflow rows use dividers rather than a uniform card grid. Credits tables become readable blocks below 700px. Other inherited responsive rules remain at 1000px and 700px; use the effective cascade rather than assuming one universal breakpoint.

## Elevation & Depth

No box-shadow is used. White paper, ice panels, thin borders and whitespace create depth. The resource dropdown uses an outlined white surface rather than a floating shadow.

### Named Rules
**The Flat Surface Rule.** Separate surfaces with color, dividers and spacing before adding elevation.

## Shapes

Restrained rounded rectangles define actions, media, disclosure panels and the work frame. The handoff logo combines a document, a receiving gesture, teal text strokes and an orange folded corner. Use the website asset assets/brand/clawdeck-handoff.svg or its matching inline geometry. The header mark is 44px desktop and 40px mobile; the full mascot origin lockup is 140px, reducing to 110px.

## Components

### Buttons

The main proof action uses navy with white text; the warm variant uses pale peach with navy. Actions have a 48px minimum height, 16px type and weight 750. Navy hover becomes teal; warm hover becomes pale warm yellow. Focus uses a 3px outline with 5px offset; the opening uses warm brown. These are minimum heights, so translated labels may grow.

### Navigation

The white header pairs the geometric mark with a Manrope wordmark (28px desktop, 26px mobile). Text links and the resources summary have a 44px minimum height. The resource disclosure is an outlined white panel with rounded corners. Mobile keeps the navigation visible on its own wrapping row; native disclosure semantics remain intact.

### Deliverable Stage Controls

Three explicit buttons select draft, review or revised draft. Selected state combines pale teal, a border, ink text and `aria-pressed=true`. Other stages use muted text; hover uses wash. Controls retain a 44px minimum height and remain available on mobile. The sample is illustrative, and a bot review does not imply human acceptance.

### Working Paper and Review Note

The white frame contains a pale teal writer/reviewer/human role strip, provenance, a deliverable heading and a warm review note. Desktop paper padding is 26px 26px 24px; mobile uses 22px 20px. Content determines height. Stage selection changes one complete sample using a 240ms clip/blur reveal with cubic-bezier(.16,1,.3,1). Reduced motion disables animation and transitions. Status, caught error and acceptance state are expressed in text.

### Media, Disclosures and Credits

Owned application screenshots and the proof video have 8px corners; captions remain outside images. Capability details and the review-video disclosure expose content through native summaries. Credits use top rules and source links, preserving mobile reading order. No input fields or standalone tag/chip family is implemented in these two surfaces.

## Do's and Don'ts

### Do:
- **Do** use the geometric handoff mark for the website and reserve the full mascot lockup for the origin story.
- **Do** keep illustrative examples labeled and human acceptance separate from bot review.
- **Do** retain resource routes, upstream credit and Preview limits at their relevant decisions.
- **Do** preserve visible keyboard focus, explicit stage state and reduced-motion support.
- **Do** describe Mac as the first available Preview rather than a product boundary.

### Don't:
- **Don't** treat this website system as an installed-app identity change.
- **Don't** restore obsolete cobalt/citron tokens from earlier CSS declarations.
- **Don't** invent customer proof, guaranteed quality or unsupported platform packages.
- **Don't** use default shadows to separate these flat surfaces.

## Product emphasis correction

The homepage leads with organizing AI assistants into a team: direct chat, roles, working groups, shared files and work tracking. Its first viewport uses an actual application screenshot with a clearly labeled demonstration origin. Draft/review/revision is an optional, lower-page example, available through a native details disclosure; it must not again become the product definition or the dominant hero. Keep Mac wording limited to first Public Preview availability. Public acknowledgments omit OpenCode Go and Swift/macOS at the user's request; setup documentation can still state actual runtime/provider requirements.

## Approved logo correction

Use the original full mascot-and-wordmark PNG intact, on an explicit white header/footer ground. Header width96px desktop /82px mobile; natural aspect ratio, no crop, no square app-icon enclosure and no duplicate typed wordmark. The user rejected the geometric replacement; it is removed. Existing app/DMG branding remains unchanged.
