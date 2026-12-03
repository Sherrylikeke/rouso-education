# Rouso project memory

Updated 2026-12-03. Project context only; never store credentials/private member records.

## Requirements and cadence
- Branded professional education demo for Rouso; Keep/Coursera are experience references. Responsive web first, app later.
- Admin manages courses/materials/videos and member access. Learners access free samples, subscribe or purchase individual courses. Production payment updates access automatically.
- Commit and synchronize every independent task, report verification, and remind user compact is safe. Continue unless user requests pause/compact.
- Parallel agents authorized. Turing completed entitlement rules. Admin child hit usage limits; parent implemented/integrated the admin module.

## Sources and assumptions
- Available PDF extraction previews from Dec 2 email: occipital/suboccipital, GERD, neurovascular and liver notes. Incomplete extraction; no actual video supplied.
- English demo, working brand Rouso Education; spelling, target audience and credentials/accreditation unconfirmed.
- Course outlines/durations are illustrative. Original vector art is decorative, not clinical diagrams. No medical claims validated; original PDFs not committed/distributed.
- Prices, purchase term, subscription coverage, refund/grace rules, downloads, geography and publishing cadence remain business decisions.

## Environment and sync
- Source root C:/Users/seand/Documents/Codex/2026-12-03/new-chat/rouso-education.
- Public repo (changed by user): https://github.com/Sherrylikeke/rouso-education, main.
- Connector reads repo, but create_tree write failed 403. Shell DNS for github.com/git.chatgpt-team.site fails. Authenticated Chrome GitHub uploads work. Local .git is initialized but not a clone and has no commits/remote; do not conflate local and remote histories or claim shell push.
- Upload pattern: Chrome id 3; /Sherrylikeke/rouso-education/upload/main/<directory> works for new directories. Choose your files with absolute paths, fill Commit summary, wait for Remove <lastfilename>, Commit changes, verify latest commit. Only basenames are preserved under the selected directory.
- Existing private Site appgprj_6b1196ee808c8191a57f5816630a118b; local .openai/hosting.json. Owner-only custom access confirmed; latest_version_number 0. Expected origin https://rouso-education-demo.sherrylikeke.chatgpt.site is NOT deployed/verified. Source push blocked by DNS. Reuse identity; do not create a second Site or change audience to fix it.

## Implemented demo
- Dependency-free ES modules. Node 20+ commands npm run dev, npm run build, npm test. Production stack undecided.
- Task 1: home, course library/search/topic/access filters, course details, four original vector themes.
- Task 2: fictional sign-in/sign-up (no passwords), sample identity/reset controls, library/saves, lesson workspace/progress, resource viewer placeholder, membership plans and simulated subscription/course checkout. Cancellation/end-date expiry preserve independent purchases.
- Task 3: Admin overview/courses/members/activity; create/edit courses; lesson/preview editing; draft/publication; PDF/video metadata selection; member course grants with expiry/reason; revoke; simulate membership expiry; preview member view; operation log.
- access.mjs pure permission rules: drafts hidden, subscriptions do not unlock purchase-only, expiring grants independent of purchases. Production requires server-side access enforcement.
- store.mjs browser sample state/persistence. learner.mjs and admin.mjs own UI modules; dialog.mjs focus/Escape/backdrop; app.mjs routes/shared context.
- Build emits self-contained dist/index.html. Rouso_Demo.html is the presentation copy at repo root. DEMO_GUIDE.md has the short presentation sequence.

## Verification and limitations
- 51 tests passed: 34 entitlement, 5 store/checkout, 12 bundle/route initialization. Source syntax and static export checks pass. Route tests check module startup/markup, not DOM/browser interactions.
- Browser QA unavailable: shell/Chrome localhost requests time out; file:// automation denied by URL policy. Do not work around using native UI/indirect browser access. No claim of browser visual/mobile/accessibility/E2E verification. Owned dev server stopped.
- Accounts, payments, uploads and permissions are browser-local simulations. No real auth/payment/video/private storage/cross-device sync. No actual teaching assets or sensitive records in demo.
- External fonts have source fallbacks and are stripped from offline export; fixed stripping logic covered by checks. No dependency installation needed.

## Remote checkpoints
- Task 1: 12148f169389a07988efd4096fc088ea3a52f9f3 root, 4557b5eda7e51e8c0c40cfa3b567ca68f4ddaca6 src, b9f5bba6f9d05f9181e419762bed7099893c9875 scripts.
- Task 2 synced via browser; latest verified docs commit 7212e83d4f69e56ac11a18b1821009f1af98b0bf. Read-back of src/learner.mjs confirmed remote contents.
- Task 3 fully synchronized and verified in Chrome: 0a13c930c49aebf80d3fd2f9e7ae08601b79a8b1 (Admin source), d78f58267d2c9b92f9fe7f37ea5ab4405a147c2c (offline build), 6135845cc7de38359eb439182476dcf190f445f5 (bundle tests), 8b22858d8e66672c017a3a70541cc40d3fbb6c82 (root source/docs/standalone HTML). Remote Rouso_Demo.html presence verified. All task code and presentation files are on main.

## Next steps
1. Demo implementation and task commits complete; compact reminder delivered. All 51 tests pass. User-facing deliverable: Rouso_Demo.html at repo root; download/open in browser, Demo controls switches roles. No pending dev server.
2. Await design/interaction feedback, or resume supported private hosting when connectivity permits. Clearly preserve simulation and unverified browser/hosting notes. Do not present an unlaunched URL as available.
3. Obtain visual/interaction feedback, resolve supported preview/hosting access and validate desktop/mobile. User making code public did not authorize public website access.

## UI review and conversion follow-up (2026-12-03)
- User reported no return from free learner Manage membership and requested all clickable UI be tested. Also requested locked courses remain discoverable to non-subscribers.
- Fixed membership back navigation, stale canceled-login callbacks, course/resource filter leakage, hidden locked-chapter preview CTA and same-route resource modal not closing. Added locked discovery cards with preview, membership and individual-purchase CTAs to My learning.
- Added tests/ui.test.mjs and tests/helpers/demo-harness.mjs with 25 DOM interaction scenarios; all declared learner/admin click action types covered. Five initial regression tests failed before repair and passed after. 76 total tests pass. UI_TEST_REPORT.md documents exact scope.
- Added MIT-licensed official LinkeDOM worker to tests/vendor (blob fa7dc792b82e558ed5265cbe5b175e7a859264cf), because npm DNS is unavailable. Test-only, excluded from exported app. Browser layout/E2E still unverified; DOM test harness explicitly documents its approximations.
- UI batch synchronized to main; final verified checkpoint 82589e718af543d79be6ea562e8e743e414933f0. Source, DOM harness, MIT test dependency, docs and standalone HTML were committed through authenticated GitHub UI because shell DNS and connector writes remain unavailable.


## Instructor biography task (2026-12-03)
- User asked for a professional introduction and real publicly available photo. Confirmed Rouso Katsaros using public clinic and institutional sources; no matching Wikipedia biography found. See INSTRUCTOR_SOURCES.md for exact links, date context and rights status.
- Added src/instructor.mjs with home intro, course instructor card and #/instructor page, source citations, return links, free-lesson/course/membership CTAs. Named portrait from The Art of Health public profile (staff member 12) stored unchanged in src/assets/rouso-katsaros.jpg (200x260). No open photo license established; rights-holder confirmation needed for public launch/marketing. Do not invent a physician title, endorsement, accreditation, testimonial or treatment outcome.
- Build embeds portrait bytes in standalone HTML. Navigation collapses at 1050px and dropdown is positioned relative to header; login/logout retained at narrow widths. CSS is unverified in a real renderer, so do not claim mobile visual QA.
- All 78 tests pass: 34 access, 5 store, 13 bundle and 26 DOM interactions. Five-role internal link sweep includes the instructor page; new journey tests source link safety, home/course profile entry, free lesson, membership and return paths. Portrait embedding verified byte-for-byte. No dev server running.
- Remote biography source commits verified on main: 499ecd96ceeedc13fd48b71cc7825ca60f57633b (src), a020638b607a32c9d4fbf281bf64fa7cb8b8810d (portrait), 0c60a537042b55e53ea8064a2bd4e48ab8c39a0a (build), 3c72b3defb87136f53c2cea76e52c2b1cefe5af2 (tests). This checkpoint and the refreshed Rouso_Demo.html are delivered together in the final root docs/export commit; its hash is reported in chat. Next task is user feedback or supported browser/hosting validation. Do not recreate repo or duplicate Site project; existing browser QA/hosting limits still apply.


## Four design directions and readability (2026-12-03)
- User asked to recover README/MEMORY, research professional sites, improve gray/small text and provide multiple options.
- Active source copy is now C:/Users/seand/Documents/ChatGPT/Rusou Education App or Web. The prior source at C:/Users/seand/Documents/Codex/2026-12-03/new-chat/rouso-education was read and copied into the empty project directory, excluding its unrelated/no-history .git. Do not claim a local clone or shell push. Public main and authenticated GitHub uploads remain authoritative; shell github.com DNS still fails.
- Read and visually inspected official Coursera, MasterClass, Medbridge and Peloton homepages. DESIGN_REVIEW.md records URLs and interpretations. Keep is only the existing product reference; no fresh Keep inspection claimed. No competitor assets copied.
- Added src/design.mjs and src/design.css: A blue/white Professional Academy (provisional default), B charcoal/rose Instructor Studio with portrait hero, C burgundy Learning Journal with serif typography and horizontal course cards, D green Everyday Momentum with linked learning stack. Full learner/admin pages use the chosen theme.
- New #/designs comparison gallery; top bar switches A-D on any route and toggles comfortable/larger text. Presentation preferences use separate rouso-design-v1 and rouso-reading-v1 keys, preserve account/filter/entitlement state and tolerate denied storage. A validated ?design=academy|studio|editorial|momentum query can initialize a direction.
- Base font 112.5% (normally 18px), large 125% (normally 20px). Regular content is 1rem, task labels about 16-17px, metadata about 14-15px. Increased spacing and hit targets; removed course-description clamp and external Google font import. Body/secondary/button palette calculations are tested against white/paper/soft surfaces. This does not certify whole-page WCAG.
- Build embeds design CSS/module and portrait; automatically refreshes Rouso_Demo.html and Rouso_Design_Options.html. The latter starts at #/designs; both are self-contained offline presentations. Chinese source labels use JS Unicode escapes to avoid Windows command encoding corruption; rendered Chinese labels are tested.
- All 85 tests pass (78 prior plus 7 design checks). Fixed a build/read race by setting npm test to node --test --test-concurrency=1 because multiple test files build the same export. Syntax checks pass. No product permission change.
- Real preview still blocked: Node prints 127.0.0.1:4173; shell HTTP readiness and Chrome navigation time out; Codex preview handoff also fails. No native or file-policy workaround. No visual/mobile/E2E/accessibility conformance claim and no successful Site deployment. Owned server stopped at teardown. Existing private Site identity/audience preserved; do not recreate it.
- Verified remote checkpoints on main: 68ece18f91c34d5cf58d5fea287ff7dd215cc03a (four source files); 6338edfb520326990a4cd0ce45e78cd31bac976e (offline build); 1ee0180b25b9379ccd0789c344fe8fb3fa73e5bb (design tests). Root exports/docs/index/package are synchronized together in the final design-delivery commit, with its hash reported in chat.
- Next: user compares A-D in Rouso_Design_Options.html and selects a direction or combination. Preserve functioning demo/access paths, then refine selected direction and do supported browser visual QA when available. No design choice has yet been approved. Continue per-task commits and compact reminders.


## Original design option added (2026-12-03)
- User supplied a screenshot of the earlier Rouso_Demo.html and requested it be added to the choices. User then explicitly clarified: original colors are good; add more demos so Rouso can choose; preserve original design unchanged. Do not apply the new readability/color redesign to E.
- Added E Original Design, id classic. Selection disables the A-D override stylesheet via #design-theme media=not all, leaving original src/styles.css and src/admin.css active. The original hero markup was copied from the previous source. Palette, baseline font size, italic connected heading, rounded anatomy artwork and layout remain original. Shared comparison controls are isolated in src/review.css. A-D and provisional academy default remain available.
- Gallery/header now list five choices; narrow-screen selector has five columns. E uses the original 16px root; the comparison reading-size control is disabled while E is selected so it cannot alter the original typography. A-D retain redesigned 18/20px text. Do not claim redesigned contrast ratios for original E.
- Build embeds src/review.css and gives the theme style an ID, supporting both source and offline exports. It refreshes both Rouso_Demo.html and Rouso_Design_Options.html. The C:/workspace/rouso-preview/Rouso_Design_Options.html presentation copy is refreshed too; user may reopen through Chrome Ctrl+O. Earlier sandbox link delivery and GitHub raw-download attempt were not verified; do not claim those worked.
- All 86 tests and syntax check pass: five-option gallery/role/route checks, contrast checks for A-D, and a new original-style preservation/return regression. No new browser-preview success is claimed; no server started.
- Previous final four-design checkpoint: 52e5110a9673607287c2d4ce32560e692aab5af3. Initial E source/test upload checkpoints 19f385f6bbfdd481b08e7ccce099f0aad91a2a98 and 959d336d8440bd19f2c2efe4aad3fdccfa988bd9 were followed by the user's original-preservation clarification. Corrected source/build/tests and final docs/exports are synchronized through GitHub UI; final hashes are reported in chat.
- Next: user compares A-E and selects a direction/combination. No direction has been approved. Preserve original E and the existing demo/access boundaries. Continue task commit/sync and compact reminders.
