# Project memory

Updated: 2026-12-03. This is project context, not a secret store.

## Confirmed user requirements
- Own branded education platform for Rouso; Keep/Coursera are experience references.
- First create a plan, feasibility assessment and project steps; presentable demo is the immediate development goal.
- Admin uploads materials, courses and video; users register/sign in.
- Free/open resources and course previews lead to recurring subscriptions; standalone course purchase is also required.
- Payment should update access automatically in production; admin can manage what members can access.
- Professional, simple, attractive design; prepare README, project memory and remote repository.

## Sources and interpretations
- Located “Some sample material” email dated 2026-12-02 and retrieved four PDFs. Available extraction previews were incomplete.
- Samples concern occipital/suboccipital anatomy, GERD techniques, neurovascular anatomy and liver teaching notes.
- Professional continuing education is an inferred positioning; audience and accreditation are unconfirmed.
- No actual video was supplied. No medical claims have been validated.

## Working decisions
- Working brand: Rouso Education; spelling requires confirmation.
- English-first demo, Chinese discussion/planning summary.
- Responsive web first; PWA and native app later.
- Clearly simulated auth/payment/upload/member states for demo; no real passwords or charges.
- Public repository (changed by user): https://github.com/Sherrylikeke/rouso-education
- Production stack and vendors remain proposals, not implemented or verified integrations.
- Keep original teaching files and private email out of Git.

## Current status
- Task 1: responsive visual shell, home, course library/search/topic/access filters and course details implemented. Four original vector illustration themes; no original PDFs distributed.
- Dependency-free browser ES modules selected for the presentation demo; production framework remains undecided. Run `npm run dev`, `npm run build` and `npm test`.
- JavaScript syntax check and static build passed. Browser validation still pending.
- Private Site registered: appgprj_6b1196ee808c8191a57f5816630a118b. Expected origin https://rouso-education-demo.sherrylikeke.chatgpt.site is NOT a verified deployment yet.
- GitHub connector reads the public repository but write attempt `create_tree` returned 403 Resource not accessible by integration. Shell github.com and git.chatgpt-team.site DNS fail. Use authenticated Chrome GitHub upload UI to synchronize tasks; do not claim shell push or successful Site deployment.
- Next: integrate tested entitlement logic and learner journeys, then admin and presentation QA.

## Working cadence
- User requests a commit and remote synchronization after every independent task, then a reminder that compact is safe.
- Update this memory at each task boundary. Do not silently pause development after a compact reminder.
- Parallel child session authorized. One child implemented access.mjs and 34 tests; parent integrates and commits.

## Compact checkpoint (2026-12-03)
- Task 1 committed remotely through GitHub UI: 12148f169389a07988efd4096fc088ea3a52f9f3 (root demo files/docs), 4557b5eda7e51e8c0c40cfa3b567ca68f4ddaca6 (src course UI), b9f5bba6f9d05f9181e419762bed7099893c9875 (scripts). Remote main was verified in browser with scripts/src directories and 5 total commits.
- Local source root: C:/Users/seand/Documents/Codex/2026-12-03/new-chat/rouso-education. Local .git initialized by Sites helper but no local commits/remote configured. Do not equate local Git history with GitHub history.
- Task 2 WIP, NOT remotely committed: src/access.mjs + tests/access.test.mjs from child; src/store.mjs + tests/store.test.mjs from parent. Access rules pass 34 tests. Store includes browser persistence, simulated checkout, shared learner records and month-end subscription date handling. App UI has not yet imported these modules; its login, membership and lesson actions remain task-1 placeholders.
- Next integrate store/access into app.mjs; implement fictional sign-in/sign-up (no passwords), role switcher, learner library, lesson workspace/progress/resource placeholder, membership plans with TBD prices and simulated subscription/course checkout. Then commit/push task 2, remind user compact is safe, proceed to admin as task 3.
- Child Turing (6b1196ed-7a00-83ea-a881-af6399ed3022) finished. Do not duplicate entitlement implementation. Review files locally; node --test runs all tests.
- Private Site identity is persisted locally in .openai/hosting.json; registration succeeded but Sites source workflow failed DNS. The expected URL is not published. No secret was written to files or Git. Attempt appropriate supported publication recovery later; otherwise clearly report local-only preview.
- Final checkpoint verification: all 39 tests passed, app syntax check passed, static build passed. No browser QA yet. PowerShell loopback readiness request timed out despite Node printing http://127.0.0.1:4173. Preview session 86014 was stopped at the compact boundary; restart and diagnose loopback before claiming preview availability. Source server is dev-only.
- Chrome browser id 3, syncTab id 1898859211 was used for GitHub uploads and marked deliverable. Browser activity was completed. Before new browser work, read/rewrite required browser documentation. Current upload pattern works even for new directories: navigate https://github.com/Sherrylikeke/rouso-education/upload/main/src (or scripts/tests); use Choose your files filechooser with absolute local paths, fill Commit summary, wait for Remove <lastfilename> button, Commit changes, verify root latest commit. Each upload only preserves basenames under the target directory. Root upload is /upload/main.
- Need browser QA on desktop and mobile after integration, honest demo notices, original PDFs excluded, no real payments or credentials. External Google Fonts have system fallbacks. SVG art is original decorative illustration, not clinical diagrams.

## Open business decisions
Brand, learner audience, video assets and rights, prices, subscription coverage, purchase duration, refund/grace-period policies, launch geography, publication cadence and expected usage.

## Session handoff rule
Update this file with implemented features, verified checks, actual URLs/commit IDs and unresolved blockers. Distinguish proposals from completed work. Never record credentials, private email bodies or personal member records.

## Task 2 implementation (2026-12-03)
- Learner UI now integrates access/store modules: fictional sign-in/sign-up (no passwords or real emails), identity switch/reset controls, course previews, library/save-for-later, chapter workspace, completion progress, resource viewer layout, membership billing options and simulated checkout.
- Subscription cancel-at-end, resume and expiry are demonstrable; purchase entitlements remain independent. Authored dialog focus trap/Escape behavior and responsive learner CSS.
- 39 unit tests pass; app/learner/dialog syntax and static build pass. Build creates a self-contained dist/index.html, with source fallback assets copied as well.
- Browser QA remains unavailable: both shell and Chrome requests to localhost timed out; browser file:// preview was denied by URL security policy. Do not retry via native UI or indirect browser workaround. Stop owned preview server at finish. No claim of visual/mobile validation.
- Sync pending: src/app.mjs, src/styles.css, src/access.mjs, src/store.mjs, src/learner.mjs, src/dialog.mjs; tests/access.test.mjs and tests/store.test.mjs; scripts/build.mjs; root README.md and MEMORY.md.
- Child Feynman 6b119afc-3c08-83ea-be7f-978ff86d9035 is implementing src/admin.mjs and src/admin.css only. Do not include it in task 2 until reviewed and integrated as task 3.
