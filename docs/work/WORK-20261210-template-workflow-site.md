# Template Workflow public-site update · 10 December 2026

Base: e1aca50. Scope: refine existing landing-page template section and linked public guides; preserve incumbent visual system and current download/demo assets. No app/runtime or installer changes.

Product basis: development application code bf61d02 verified editable briefs/criteria, selected room bots, bounded review/revision and exact passed Writer→Board handoff; human acceptance remains separate. Content/Support/Meeting use Draft Review; Proposal/Learning use three roles, Learning pins source versions. Do not claim model reviews guarantee content quality.

Availability: public Preview0.1.0-dev.4 release notes identify source f699807, preceding this development flow. Label the new flow as development-only and do not imply the public DMG was upgraded. The old approval video/screens remain explicitly dated, not evidence of the new flow. Release notes: https://github.com/BBM-Co-ORG/get-clawdeck/releases/tag/v0.1.0-dev.4

Acceptance: five template paths findable; brief/roles/criteria/revision limits/Board acceptance clear; public Preview distinction visible; linked template guides consistent; no credentials, account/workspace IDs or raw private test logs published. Check local assets/anchors, HTML, catalog unchanged, desktop/mobile rendering and keyboard disclosure. Record deployment outcome after observation.

Status: complete; homepage and public support form verified live.

## Homepage scope extension

User authorized homepage implementation and publication, including pending template work: clear newcomer/returning-user paths, truthful CTA destinations, release requirements/date, a realistic first-job guide supported by the downloadable Preview, and a help center. Preserve screenshots, fonts, colors, thClaws credit and dated demo. No new installer/app deployment. Native HTML disclosures avoid unnecessary JS; help intake uses public GitHub issue forms without posting issues automatically.

Additional acceptance: download links retain correct asset; no trial CTA leading to feedback; manual first-job path distinct from development-only automation; FAQs and redacted structured issue reporting work on mobile/desktop; no unsupported private-data or platform guarantees.

## Verification · 10 December 2026

Checked tree: base e1aca50 plus the explicit homepage/template/issue-form diff prepared for commit.

- PASS — static: strict HTML element nesting, unique IDs and local anchors/assets, relative Markdown targets, YAML issue forms with unique field IDs, and `git diff --check`.
- PASS — `workspace-catalog.json` and `templates/workspaces/index.json` remain byte-identical to base; no template JSON, app code, installer, credentials or runtime data changed.
- PASS — isolated static HTTP preview, browser checks at actual CSS widths 1440, 768 and 390. Product definition appears in the hero; CTA routes reach the intended sections; help and sample brief disclose via Enter with visible focus; no horizontal overflow. Download layout has two columns on tablet/desktop and one on mobile. Fixed an extra closing div discovered in tablet review and rechecked the corrected render.
- PASS — release version/date, Apple Silicon/macOS requirements and source revision checked against published v0.1.0-dev.4 release metadata. Installer URL preserved. Development workflow availability is explicit in homepage, FAQ and template docs.
- PASS — final source/diff self-review for scope and unsupported claims. No independent review performed.
- Detector warnings — static Impeccable scan flagged inherited colored section wrappers/video padding and a low-contrast pairing inferred without the actual child override. Rendered workflow paragraph is #c4dce9 on #092c4c; section text is inset by the existing `.frame` gutters. No unsupported design-system rewrite performed.
- Browser capture limitation — in-app browser returned blank captures at some deep mobile anchors; Chrome provided the mobile help/brief and corrected tablet download renders. Viewport overrides reset and temporary preview tabs closed.
- NOT RUN — fresh installer onboarding or live provider calls. This is website/documentation verification; first-job instructions are not presented as a new app acceptance run. App 18800 was not changed or restarted.

Publication: homepage commit `7ec04e7` fast-forwarded to main and pushed. GitHub Pages run [48418792381](https://github.com/BBM-Co-ORG/get-clawdeck/actions/runs/48418792381) completed successfully. PASS — live browser observed the new product definition, stylesheet `homepage-20261210`, first-job/help sections and five template links. PASS — GitHub rendered the new bug-report form with version, system, reproduction steps, expected/actual fields; no issue submitted. Public URL: https://bbm-co-org.github.io/get-clawdeck/ . Temporary static preview stopped; app 18800 unchanged. Retain the previous e1aca50 revision as rollback reference; revert this website change if needed, without touching app data or assets.
