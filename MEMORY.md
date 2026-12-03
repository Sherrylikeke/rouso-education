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
- Task 3 sync pending at this write: src/admin.mjs, src/admin.css, src/app.mjs; scripts/build.mjs; tests/bundle.test.mjs; root index.html, README.md, MEMORY.md, DEMO_GUIDE.md, Rouso_Demo.html. Existing access/store/learner/dialog modules and access/store tests synced in task 2.

## Next steps
1. Finish task 3 commits, verify remote main and actual commit IDs, remind user compact is safe.
2. Deliver standalone HTML; clearly state simulated functions and unverified browser/hosting. Do not present an unlaunched Site URL as available.
3. Obtain visual/interaction feedback, resolve supported preview/hosting access and validate desktop/mobile. User making code public did not authorize public website access.
