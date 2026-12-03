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
- GitHub connector can access the now-public repository. Shell github.com DNS still fails. Use GitHub tree/commit/ref API with an expected-head lease to synchronize complete tasks; do not claim shell push.
- Next: integrate tested entitlement logic and learner journeys, then admin and presentation QA.

## Working cadence
- User requests a commit and remote synchronization after every independent task, then a reminder that compact is safe.
- Update this memory at each task boundary. Do not silently pause development after a compact reminder.
- Parallel child session authorized. One child implemented access.mjs and 34 tests; parent integrates and commits.

## Open business decisions
Brand, learner audience, video assets and rights, prices, subscription coverage, purchase duration, refund/grace-period policies, launch geography, publication cadence and expected usage.

## Session handoff rule
Update this file with implemented features, verified checks, actual URLs/commit IDs and unresolved blockers. Distinguish proposals from completed work. Never record credentials, private email bodies or personal member records.
