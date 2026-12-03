# Rouso Education demo walkthrough

## Open the demonstration

With Node.js 20 or newer, run `npm run build`. Open `dist/index.html` in a modern browser. This single HTML file contains its scripts, styles and original vector artwork. No dependency installation or local server is required for the exported version. `npm run dev` is available for normal development when localhost access is permitted.

This is an interaction demo, not a production service. There are no real accounts, passwords, card payments, teaching videos or original teaching PDFs. Displayed lesson outlines/durations and all account records are illustrative. Prices and purchase terms remain to be decided.

## A short presentation

1. Start at Discover. Show the featured learning path and the course collection.
2. Open Courses. Search for a topic; try a topic chip and access filter. Clear filters to restore all four sample courses.
3. Open the head and neck course. Preview the first lesson as a guest. Open a full lesson and show its locked state.
4. Use Demo controls to switch to Alex, the free learner. Complete an open lesson, save another course and view My learning.
5. Open Membership. Choose Monthly or Annual and simulate a subscription. Explain that only Membership-labelled courses unlock.
6. Visit the visceral upper digestive course. It remains individual-only. Simulate its course purchase to unlock it separately.
7. Return to Membership and simulate expiry. The membership course locks, while the individually purchased course remains available.
8. Switch to Rouso in Demo controls to open Admin studio. Demonstrate course publication and scoped member access.
9. Use Reset demo data to restore the original sample collection and fictional accounts before the next presentation.

## Sample accounts

| Account | Starting access |
| --- | --- |
| Guest | Open courses and flagged preview lessons |
| Alex Morgan | Free account resources, no subscription/purchases |
| Jordan Lee | Membership course access; individual-only courses remain locked |
| Sam Taylor | Individual upper digestive course purchase, no subscription |
| Rouso Studio | Admin preview mode |

## What persists

Demo course edits, selected identity, simulated entitlements, progress and saved items stay in this browser's local storage. Another browser or device has its own independent demo. If browser storage is unavailable, the app reports that changes last for the visit. Reset removes local demo edits only.

Selecting a teaching file in the admin demo records metadata only, not the original file contents. No private files or patient/member information should be entered into this demo.

## Verification limits

Unit tests verify access rules and the simulated account lifecycle. Syntax and build checks verify the modules and exported HTML script. Browser visual, responsive and end-to-end interaction QA remains pending because the current preview environment blocks localhost connectivity and file URL automation. No published Site URL has been verified.
# Instructor introduction

From the homepage, select **Meet Rouso & explore his background**, or use **Meet Rouso** in the header/footer. Show the portrait, education/practice/teaching background and linked public sources. Course details also link to this page through **About Rouso**. Follow **Explore a free lesson**, then return to the profile and choose **Explore membership** to demonstrate the journey from instructor credibility to trying and choosing learning access.



## Design comparison

For the five-option review, open Rouso_Design_Options.html. Choose A, B, C, D or E to enter the full demo. Use the top bar to compare the same page in each direction and the Aa control to increase reading size. Follow the course, instructor and membership journeys in your preferred design. Courses and account permissions are shared across all five directions. Return using the design-comparison link at the top. No final brand direction has been approved.

E Original Design uses the original palette, font sizes, italic connected headline, rounded anatomy artwork and layout unchanged. It is an additional choice, not a revision of the original.
