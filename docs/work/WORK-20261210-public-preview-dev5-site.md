# Public Preview dev.5 website alignment · 10 December 2026

Base bbee58f. User authorized a new DMG release and aligned website. Prepare homepage, README, five template guides and issue-form version example for dev.5; switch first-job guide from manual copying to Content Draft Review. Preserve human acceptance, bounded rounds, quality limitations, prior version availability, Mac requirements and ad hoc signing notice. Do not publish links until verified release asset exists.

Status: complete. Public package and six-page portal published and verified; see app release work record WORK-20261210-04 for artifact evidence. Historical homepage work record remains dated evidence of the earlier dev.4 distinction.

## Reference structure applied

User requested studying https://openbot.run/ and https://thclaws.ai/ and replacing each section's content with ClawDeck truth. Read both public homepages and inspected rendered introductions on 10 December 2026. OpenBot leads with identity, a product preview and benefits before commercial/setup questions. thClaws shows working surfaces and release highlights before deeper capabilities/install details. This is an information-order reference, not permission to copy branding, media, provider/platform claims or prices.

ClawDeck order: definition and real screenshot → dated approval demo → practical capabilities/audience → Bots/Working Groups/Board flow → five templates → release/download → first-job guide → reference guide → help → runtime credit → feedback. Reused owned assets and incumbent colors/type. No hosted-service/pricing/social-proof or unsupported model claims added. The older demo remains explicitly labeled synthetic and revision-specific; it does not pretend to show the new automated review loop.


User further clarified that content need not live on a single page. Implemented six actual pages with shared navigation/footer: homepage for definition, proof, practical benefits, workflow, use cases and download summary; `workflows.html` for the five full starters; `start.html` for first task; `guide.html` for reference screenshots; `download.html` for release/install/runtime; `help.html` for FAQs and issue intake. Existing public homepage anchors remain useful entry points to resource links where possible. No copied reference-site media or visual world.

## Verification

Checked tree: bbee58f plus the explicit dev.5/multipage diff. PASS — strict nesting, one H1 per page, unique IDs, local assets and cross-page/fragment links across six HTML pages; relative Markdown links and YAML parse; catalog JSON remains byte-identical. PASS — browser navigation and no horizontal overflow on all six pages at actual CSS widths 1440/768/390; inspected desktop homepage/templates and mobile help/first-job renders. FAQ opens using Enter with visible focus. Shared menu/footer point to actual resource pages; current resource is underlined via aria-current. Static detector reviewed; inherited section wrapper/contrast-inference warnings are checked against rendered child colors/gutters, no blanket detector-clean claim. No provider calls or runtime changes for website checks.

Release draft asset uploaded with GitHub-reported SHA-256 `3999b24918d95f1ecc1d5e7992b013c634a1b6573a0975cc42df0f2e43071a75`, matching local DMG. Release published at https://github.com/BBM-Co-ORG/get-clawdeck/releases/tag/v0.1.0-dev.5 ; re-downloaded public DMG and verified the same SHA-256. PASS — Pages run [48421318493](https://github.com/BBM-Co-ORG/get-clawdeck/actions/runs/48421318493) completed successfully for content commit `b769fef`. Live browser verified all six pages, dev.5 release/download URL, current stylesheet, full template list, automatic first-job instructions and removal of obsolete dev.4 availability claims. Root URL may retain browser/CDN cache briefly; canonical index.html and new resource pages served the new tree. Self-review only.
