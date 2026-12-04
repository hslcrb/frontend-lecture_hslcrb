# 2026-12-04 — Integrated history implementation log

## Scope and decisions

Fixed source: [677cdb626788951289ad09fe1955fba42672cccf](https://github.com/hslcrb/frontend-lecture_hslcrb/commit/677cdb626788951289ad09fe1955fba42672cccf). The current tree contained 139 tracked blobs (recursive listing not truncated). Original refs showed only main; tags, original PRs, issues and releases returned empty lists. A historical archive branch is mentioned by existing documentation, but the current heads listing did not contain it. Only the first 20 original commits were inspected as a listing; parent-by-parent content and asset history are not exhaustively reviewed.

The source documents distinguish the original educator's materials from this independent implementation. No course text, student data, answer keys, authentication values or third-party binary assets were copied into the new journal. Copyright and asset reuse permissions still require verification. The existing development history remains intact.

- [Narrative commit](https://github.com/hslcrb/frontend-lecture_hslcrb/commit/1efb4af4eb79a1abada1c2b00d9f5b37fe61e07f): 6 sections, each with KO/EN/JA text and immutable source links. Historical migration counts are attributed to earlier documentation, not a live D1 query.
- [Generator commit](https://github.com/hslcrb/frontend-lecture_hslcrb/commit/c4eb46d991ec5a09892bcad66c7a01e7b2647f73): plain-text Markdown subset, strict ordered language triplets, evidence URL allowlist, numeric parity, deterministic JSON-escaped TSX, token-based CSS and Node tests. Rich HTML and arbitrary Markdown execution are not supported. Generated file is tracked and can be checked for drift.
- [Integration commit](https://github.com/hslcrb/frontend-lecture_hslcrb/commit/c8facf2dbf4c01a40309fd16abd673c499f27ed3): existing Vite build/dev scripts generate TSX; history is reachable at /history from the learning navigation. The Worker route remains after the original Access and enrollment checks. No authentication, deployment, D1 schema or original lesson content was modified.
- The route, native language selector, heading/section structure, focus styling and layout tokens are implementation choices, not assertions of live accessibility or design parity.

## Actual verification and failures

- JavaScript execution against the actual retrieved Markdown: 7/7 checks passed (triplets, deterministic output, missing language rejection, raw HTML rejection, unsafe URL rejection, numeric mismatch rejection, one-language regeneration and preservation of other languages).
- Local environment: Node v22.16.0, npm 10.9.2, Git 2.47.3, global TypeScript 5.8.3, Chromium 144. Exact generator copied to local fixture; `git hash-object scripts/generate-history.mjs` returned df0b3a50dcb7d006c835370ac3b1119dd59abac2, matching the repository blob.
- Local fixture CLI: `node scripts/generate-history.mjs` exit 0; `node scripts/generate-history.mjs --check` exit 0. Editing English prose made --check exit 1 with "Error: Stale generated history; run npm run history:generate". Regeneration and repeat check exit 0. Removing Japanese heading caused exit 1, "Error: Expected ja in S01"; previous generated SHA-256 remained 68cee20b66edc5c1aabc809a4f3e96cff0cb2790ecadedd985ebff33b1581482. This was a synthetic fixture, not the full product checkout or rendered page.
- Full clone attempt: `timeout 15 git clone --no-checkout https://github.com/hslcrb/frontend-lecture_hslcrb.git /tmp/p11-original` exit 128, "Could not resolve host: github.com".
- Dependency installation from a mirrored original dependency manifest: `npm install --offline --ignore-scripts --no-audit --no-fund` exit 1, ENOTCACHED: "request to https://registry.npmjs.org/@cloudflare%2fvite-plugin failed: cache mode is 'only-if-cached' but no cached response is available."
- Full product `npm test`, `npm run build`, authenticated browser E2E, actual D1 data, asset rights and screen reader checks NOT RUN. No production deployment.

## Next verification

Restore an authorized clean source checkout and registry access; run the original and changed product test/build commands with declared versions. Verify generated history in a real authenticated browser and confirm unauthenticated and unenrolled requests are still rejected. Inspect original commit history and both parents of merges, source rights, actual asset appearance and learning navigation. This is a partial implementation for review, not strict completion. No merge or deployment requested.
