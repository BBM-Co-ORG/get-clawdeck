# Public repository rename · 10 December 2026

Status: complete. User renamed the public repository to `BBM-Co-ORG/getClawDeck` and requested updating dependent URLs. Base 4b9ff41. Update GitHub/Pages/raw/social-image/template/release/support links across all six pages and docs; shared repository origin updated to the canonical remote. Preserve historical local checkout paths and dated results.

App online catalog endpoint also depends on Pages and is corrected in app WORK-20261210-05. Prepare dev.6 public package for that correction; leave existing releases/bytes available. Publish website links only after verified dev.6 asset is public. Verify local cross-page anchors and remote canonical catalog/download URLs, Pages deployment and live browser.

## Checks before publish

PASS — static validation of all six HTML pages: balanced elements, unique IDs, cross-page/fragment anchors and local media; Markdown links resolve; catalog JSON unchanged. Tracked public text has no remaining old spelling. Canonical raw JSON URLs verified through GitHub Contents API; Pages settings and repository About homepage already use getClawDeck. Existing dev.4/dev.5 release bodies contain no obsolete repo links. No layout change, provider use or runtime restart. App has 273 regression tests and 7 targeted fixtures passing; dev.6 bundled loader reaches the canonical catalog with source github and eight entries. Source/package verification in app work record WORK-20261210-05; no new live-provider or Gatekeeper claim.

Published dev.6 prerelease: https://github.com/BBM-Co-ORG/getClawDeck/releases/tag/v0.1.0-dev.6 . Public re-download SHA-256 matches `84728c0ea0590ece38933620f7889ce4087b3c5193bada565b43f398595147b1` (46,224,340 bytes). PASS — Pages run 48462895572 completed successfully for content commit 3023553. Live CUA inspected all six pages under `/getClawDeck/`: no obsolete repo URLs in links/media/social metadata, correct canonical og:image and public repository footer, dev.6 DMG URL, loaded hero image (1360px). Public re-download checksum matched. No installed app deployment; historical local checkout paths are not renamed. Self-review only.
