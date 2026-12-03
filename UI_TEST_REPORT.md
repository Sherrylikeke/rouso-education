# UI interaction review — 2026-12-03

## Fixed issues

| Issue | Trigger | Result after fix |
| --- | --- | --- |
| Missing membership return navigation | Free learner opens Manage membership | Explicit Back to My learning link; guest gets Back to courses |
| Deferred action survived canceled login | Guest selects Save, closes login, later signs up | Canceled Save no longer resumes after unrelated signup |
| Filters leaked between collections | Select Head & neck in Courses, then open Free resources | Each collection retains its own search/topic/access state |
| Preview route hidden by CSS | Open a locked full chapter | Direct free-preview link remains visible |
| Resource access modal stayed open on same-route link | From a preview, open locked resources and click that preview again | Modal closes and the underlying page is usable |

## Conversion improvement

My learning now includes a More to discover collection of all published courses the current learner cannot access. Cards show access type, preview/course-detail links and membership or individual-purchase actions. The full catalogue continues to show all published courses to guests and non-subscribers. Drafts stay hidden.

## Automated interaction coverage

26 DOM interaction scenarios cover the existing action types in both learner and admin modules, plus link navigation across guest, free learner, subscriber, individual purchaser and admin states. Tests dispatch click/input/change/submit/keyboard events against the HTML DOM and run the real application event handlers.

- Header/footer/catalog/course/learning/library/membership/admin internal links.
- Search, topic/access filters, empty-state reset and independent collection filters.
- Menu, dialogs, backdrop/Escape, keyboard tabs and focus wrap/return.
- Login/signup/logout, deferred checkout and completion, account switching/reset.
- Saved courses, progress toggling, resource tabs, locked/full resource access.
- Monthly/annual subscription, cancellation/resume, expiry/renewal and independent purchases.
- Admin creation/editing, required content errors, chapters, publication/unpublication.
- PDF/video metadata validation, member search, expiring grants/revocation, learner preview and audit updates.
- Missing routes and unavailable browser storage.
- Home/course instructor links, profile return navigation, source-link attributes, and the free-lesson/membership conversion journey. The link sweep now includes the instructor page for all five roles.

The first five regression tests were run against the old implementation and failed, then passed after repair. Total tests: 78, including previous access/store/bundle tests and a portrait byte-for-byte embedding check. Navigation CSS now anchors its dropdown to the header, collapses before the expanded five-link menu becomes crowded, and retains login/logout at small widths; rendered viewport verification is still pending.

## Limits

DOM simulation uses the official LinkeDOM worker build with a small local adapter for routing/storage/forms/focus. This is not browser E2E automation or a layout renderer. Browser visual, actual mobile viewport, native file picker and browser validation checks remain pending: localhost connectivity is unavailable and file URL automation is blocked. No claim that every pixel/real-browser interaction has been validated.


## Four-design readability review (3 December 2026)

85 automated tests now pass. Seven new checks cover the four-option gallery and entry buttons; design/reading switching while preserving search and learner state; locked previews and membership return paths in all four designs; subscriber/purchaser/admin access; unavailable storage; self-contained gallery export; and palette contrast values extracted from the actual CSS. The base paragraph colors exceed 7:1 on white/paper/soft theme surfaces, secondary colors exceed 4.5:1 and primary-button text exceeds 4.5:1. This is palette validation, not a whole-page accessibility certification.

The test runner executes files sequentially to prevent concurrent builds of the same HTML export from racing. Supported HTTP readiness and Chrome preview attempts still time out; Codex preview handoff fails. Desktop/mobile layout and native-browser E2E remain unverified. See DESIGN_REVIEW.md for details and reference review.


## Original teal option added (3 December 2026)

The same 85 tests now exercise all five choices A-E, including E Original Teal. Gallery entry, route continuity, larger text, locked previews, membership returns and subscriber/purchaser/admin permission checks include the original design. Palette contrast checks include the fifth palette. The narrow-screen selector now has five columns. Browser visual verification remains subject to the recorded preview limitation.


## Original-preservation clarification

User clarified that E must preserve the original colors and design unchanged. E now uses the original base and admin styles and original hero markup; A-D theme overrides are disabled only for E. The neutral comparison controls are separated into src/review.css. All 86 tests pass, including a regression for returning from original styling to A-D. Palette contrast targets apply to the four redesigned themes; the original palette is preserved as requested. Browser visual QA remains unverified.
