# Rouso Education

Professional learning platform for Rouso Katsaros. Planning baseline: 2026-12-03.

## Status
Interactive demonstration in development. Responsive home, course discovery/details, fictional accounts, learner library/progress and simulated membership/individual-course checkout are implemented. Admin course editing/publication, lesson/preview configuration, file metadata selection, member grants/revocation and activity history are implemented. All authentication, upload and payment behavior is simulated. Repository: https://github.com/Sherrylikeke/rouso-education (public, changed by the owner).

Run with Node.js 20+: `npm run dev` (http://127.0.0.1:4173), `npm run build` and `npm test`. No dependency installation is required. The build produces a self-contained `dist/index.html` that can be opened directly for a presentation. Prices are TBD, videos/PDF viewer are placeholders and all account/payment state is browser-local. Browser visual validation is currently blocked by preview connectivity and file URL policy; 86 access/store/bundle-route/DOM-interaction/design tests and syntax/build checks pass. Browser ES modules were chosen for a lightweight, portable demo; the production stack remains a separate decision.

## Product direction
Combine Coursera-style structured courses with Keep-inspired ongoing learning: short lessons, saved progress, new content and a personal learning library. Build a responsive website first, consider an installable PWA next, and assess a native app after real usage validates the need. Do not copy either product's branding or assets.

Initial positioning is professional anatomy/manual-therapy education, inferred from supplied materials. Intended audience and final brand spelling remain to be confirmed. Use Rouso Education as the working brand; the user also referred to Rusou/Rouso/Roušo.

## Source material
Reviewed the parent email and available extracted text from four PDF attachments in “Some sample material”, dated December 2, 2026. Extraction previews are incomplete; a complete editorial and visual review is still required before publishing lessons. No video was supplied. These are source teaching notes, not verified medical guidance.

| Exact attachment filename | Proposed category | Demo use |
| --- | --- | --- |
| Occipital Nerves and the Suboccipitals.pdf | Head and neck anatomy | Course detail and sample resource |
| GERD Treatment Techniques.pdf | Visceral/manual therapy | Structured course concept |
| Nerve and Vascular - Copy.pdf | Neurovascular anatomy | Searchable reference resource |
| The Ultamate Liver Summary.pdf | Visceral anatomy | Course/resource concept |

Retain original filenames in source inventory; improve display titles only. Original PDFs, email exports and personal information must not be committed. Confirm content/image rights and instructor review before publication. Do not invent qualifications, accreditation, testimonials, medical efficacy claims or real lesson videos.

## Demo scope
English-first interface, Chinese planning documentation. Responsive desktop and mobile layouts.

1. Home: clear instructor-led positioning, featured topics, free sample and membership call to action.
2. Course library: search and filter by topic, access type and level.
3. Course detail: description, outcomes, chapter outline, sample lesson, included resources and clear access labels.
4. Learning workspace: video placeholder clearly identified as a demo, lesson navigation, PDF preview concept and saved progress.
5. Account journey: simulated sign-up/sign-in, personal library and continue-learning state. Never collect real passwords in a browser-only demo.
6. Membership and purchase: illustrative monthly/annual plans, individual course purchase and simulated unlock. Prices remain TBD.
7. Admin: course/lesson editor, draft/publish workflow, simulated file selection, membership directory and time-limited access grants/revocations.
8. Demo controls: switch guest/free/subscriber/course-owner/admin roles and reset sample data. Explicitly label all payments, authentication and uploads as simulated.

Demo data may persist in browser storage for presentation only. It is not security, real user management, durable upload storage or a production entitlement system. Do not upload confidential or patient data. Use fictional members.

## Access model
Authentication roles and learning entitlements are separate. A single user can own individual courses and also have a subscription. Content visibility is public, registered-free, member-included or purchase-only. Course settings explicitly determine whether subscription includes the course; lesson preview is an independent flag.

| Visitor | Public resources | Registered-free resources | Included member courses | Individually purchased course |
| --- | --- | --- | --- | --- |
| Guest | Yes | Sign-in required | Preview only | Preview only |
| Free account | Yes | Yes | Preview only | Preview only |
| Active subscriber | Yes | Yes | Yes | Only if separately owned or included |
| Course purchaser | Yes | Yes | Only if separately entitled | Yes, within purchase terms |
| Admin | Content management | Content management | Content management | Content management |

All production access must be enforced server-side for lessons, PDFs and video URLs. A hidden button is not protection. Deny by default when no valid entitlement exists. Drafts are never learner-visible. Admin access is checked on every privileged operation.

Proposed policy: cancel-at-period-end retains subscription access until the paid end date; expiry removes subscription access while preserving separately purchased courses. Purchase duration, refund revocation, failed-payment grace period and whether future releases are included must be explicitly agreed before launch. Manual grants require scope, expiry, reason and audit history. Grants are additive and do not silently erase independent purchases; a global suspension is a distinct action.

## Implementation phases and estimates
Estimates are planning ranges for one developer with timely content and feedback, not delivery commitments.

| Phase | Work | Exit condition | Effort estimate |
| --- | --- | --- | --- |
| 0: Definition | Audience, content inventory, access matrix, design direction | Approved demo scenarios and assumptions | 1–2 working days |
| 1: Interactive demo | Learner/admin screens, seeded data, simulated access | Present all demo scenarios on mobile and desktop | 4–7 working days |
| 2: Production foundation | Auth, database, real admin, private uploads and media | Server-enforced permissions and persistent records | 2–3 weeks |
| 3: Commerce | Payment test environment, webhook processing, subscription lifecycle | Purchases and lifecycle tests reconcile correctly | 1–2 weeks |
| 4: Pilot | Content entry, accessibility, backups, recovery, monitoring | Owner content sign-off and pilot acceptance | 1–2 weeks |
| Later | PWA polish, notifications, possible native app | Prioritized using actual learner demand | Separately scoped |

Production MVP total: roughly 5–9 weeks after demo scope approval, excluding video production and unresolved provider setup. Demo is feasible with existing PDFs; authentic video lessons need instructor-provided recordings. Ongoing subscription value depends on an agreed publishing cadence, not simply enabling recurring billing.

## Technical direction (proposed, not installed)
Use TypeScript and component-based UI for maintainability. A lightweight static React demo can model interactions through replaceable service interfaces. Production needs server routes, managed relational data/auth, private object storage, a video streaming provider, and a payment provider. Candidate services include Supabase, Stripe, Mux or Cloudflare Stream; selection requires checking current official documentation, supported deployment runtime, costs and account availability before implementation. No current pricing or provider compatibility is asserted here.

Core records: profiles, courses, modules, lessons, resources, products, product-course mappings, orders/order_items, subscriptions, entitlements, learning_progress, webhook_events and admin_audit_log. Use stable IDs, explicit publication status and timestamps. Keep payment-provider IDs separate from internal IDs. Store entitlement source (purchase/subscription/manual), scope, start/end and revocation state. Keep purchase and subscription access independent.

Payment flow: create checkout on the server using validated product IDs; provider processes payment; verify signed webhook; persist/deduplicate provider event; reconcile actual provider state; atomically record order/subscription and entitlement; authorize future requests from server data. A success redirect must never grant access. Handle duplicate and out-of-order events, asynchronous payment failure, refunds, cancellation, renewal and reconciliation. Never store card details.

Production content flow: admin creates draft, uploads to private storage or streaming provider using scoped upload authorization, waits for processing, reviews and publishes. Learners receive expiring authorized file/video access after server entitlement checks. Restrict file types/sizes and validate uploads. Video links cannot prevent all screen recording; do not promise absolute copy protection.

## Visual direction
Professional, clear and spacious. Deep navy/ink headings, white and cool light-gray surfaces, restrained teal accents and anatomy imagery used with permission. Strong typography, comfortable spacing, calm course cards, clear labels for free/member/purchase access. Avoid dense dashboards on the marketing homepage. Admin uses a practical sidebar and readable tables. Design at mobile and desktop widths, support keyboard focus, sufficient contrast, captions/transcripts and accessible forms.

## Acceptance and validation
- Guest can discover an open resource and preview a locked course.
- Free user can access registered-free content and sees a clear upgrade path.
- Simulated subscription unlocks only included content; simulated course purchase unlocks that course.
- Subscription expiry leaves independent purchases intact.
- Admin can create/edit/publish a demo course and change a fictional learner's scoped access; learner view reflects it.
- Draft content remains hidden from learners; purchase-only content stays locked for unrelated subscribers.
- Reset restores demo seed data. No real charge, real credential collection or claim of secure production access.
- Desktop and mobile journeys work; keyboard navigation and empty/error states are usable.
- Production adds authorization bypass tests, private URL checks, duplicate/reordered webhook tests, expiry/refund/failed-payment cases and backup/restore verification.

## Cost and feasibility
The feature set is technically feasible. Demo avoids payment and video-service operating costs. Production budget must cover domain, hosting/database, transactional email, storage/egress, video streaming and payment processing. Model video usage as active learners × watch minutes per month; storage alone is not a sufficient cost estimate. Collect launch geography, member count, library size and expected viewing time before estimating recurring costs. Custom development offers control but requires maintenance; a hosted LMS should also be evaluated before committing to a production build.

## Decisions still needed
Final brand spelling/logo; intended learner qualifications and countries; language; authentic video and image rights; monthly/annual pricing; subscription inclusion policy; standalone access duration; download policy; refund/grace-period rules; launch audience and publishing cadence. None blocks a clearly labelled demo using placeholders and stated assumptions.

## Next implementation steps
1. Review this scope with the owner and record changes in MEMORY.md.
2. Map the four sample topics to course/resource seed data and define the presentation script.
3. Build the visual shell, course discovery and detail screens.
4. Add learner state, simulated entitlement service and learning workspace.
5. Add admin editing, publication and membership management.
6. Validate the acceptance scenarios; publish a private demo and record verified URL/limitations.
7. Select production services only after demo feedback and validate current official docs.

See MEMORY.md for continuity and AGENTS.md for contributor rules.

## Present the demo

Download `Rouso_Demo.html` from this repository and open it in a browser, or run `npm run build` and use `dist/index.html`. See DEMO_GUIDE.md for a short presentation script. Use **Demo controls** to switch learner/admin identities or reset sample data. The self-contained export needs no local web server.

This is a demonstrable interaction prototype. Original teaching assets and real authentication, payment, secure media storage, cross-device data sync and backend authorization are not connected. No live Site deployment has been verified. Browser visual/mobile and interaction QA remains pending.

## Interaction review

See UI_TEST_REPORT.md. Membership management has explicit return navigation and My learning exposes locked course previews and paid access options. The DOM interaction suite executes all current learner/admin click action types and exercises five identities. Real browser layout/native-input E2E QA is still pending. Test-only LinkeDOM is vendored with its MIT license and is not part of the delivered app.

## Meet the instructor

The homepage, course details and **Meet Rouso** page now introduce Rouso Katsaros using his public clinic biography and institutional records. The named clinic portrait is embedded in the standalone export. See INSTRUCTOR_SOURCES.md for evidence, date context and photo reuse status. The profile includes source links and routes into free learning, course discovery and membership. All 86 automated tests pass, including the existing 26 DOM interaction scenarios and eight design checks; browser visual/mobile verification remains pending.


## Compare five visual directions

Open [Rouso_Design_Options.html](Rouso_Design_Options.html) in a browser to compare A Professional Academy, B Instructor Studio, C The Learning Journal D Everyday Momentum and E Original Design. Each opens the complete working demo. The top comparison bar switches design on any route and offers a larger reading size. A-D use normally 18px body text, rising to 20px with the reading control. E preserves the original palette, font sizes and layout; browser font preferences remain respected. Text colors and course summaries are clearer, with no description line clamp. Design preference never changes course access or account state.

See [DESIGN_REVIEW.md](DESIGN_REVIEW.md) for reference websites, design rationale, contrast calculations and verification limits. All 86 automated tests pass. Real browser rendering remains unverified because supported local preview requests time out. No hosted URL is claimed. The build now refreshes both standalone presentation files automatically.
