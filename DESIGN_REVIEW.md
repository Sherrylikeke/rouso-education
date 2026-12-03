# Rouso design review

Reviewed 3 December 2026. User feedback: text is too small and too gray; compare several professional visual directions before choosing one.

Open **Rouso_Design_Options.html** in a browser. It starts at the five-option gallery. Choose a complete demo, then use the comparison bar to change design on any route. **Rouso_Demo.html** opens the homepage. Both files work offline and embed the existing instructor portrait.

| Option | Direction | Layout and typography | Intended emphasis |
| --- | --- | --- | --- |
| A: Professional Academy | Blue and white | Sans-serif headings, divided content sections, three-column course cards | Clear, credible professional education; provisional default |
| B: Instructor Studio | Charcoal and rose | Dark split hero with portrait, bold headings, bright course reading surfaces | Rouso's personal teaching brand |
| C: The Learning Journal | Burgundy and white | Large serif headings, fine rules, horizontal course cards | Editorial character and depth |
| D: Everyday Momentum | Forest green and light green | Bold headings, pill buttons, linked learning cards | Returning learners and ongoing membership |
| E: Original Design | Original teal and sage | Original split composition, italic connected headline, large rounded anatomy artwork | Original design supplied in the user screenshot, unchanged |

The layouts share the same courses, account state, instructor evidence, access rules and checkout simulation. Design choice is independent of learner permissions. The choice and reading size are saved separately in browser preferences when available. No direction is a final brand approval.

## Reading improvements

- In A-D, base text is 112.5% of the browser's default, normally 18px. The larger reading setting uses 125%, normally 20px. Browser font preferences remain respected.
- Regular course descriptions and lesson content use 1rem. Repeated task labels and controls are about 16-17px; secondary metadata is about 14-15px at the default scale.
- Primary paragraph colors exceed 7:1 on the white, paper and soft palette surfaces in A-D. Secondary colors exceed 4.5:1 on these surfaces. Primary button text exceeds 4.5:1. Automated calculation checks these color pairs; it does not establish whole-page WCAG conformance.
- Line spacing, button sizes and focus indicators were strengthened; course descriptions no longer use a two-line clamp.
- The external font request was removed. Native Arial/Helvetica fallbacks and Georgia work in the self-contained exports.

## Reference review

Official homepages were read and visually inspected in Chrome. Observations are design interpretations, not endorsements or claims about Rouso's qualifications.

| Official reference | Borrowed design principle | Applied direction |
| --- | --- | --- |
| https://www.coursera.org/ | Course discovery, explicit sections, free entry points, strong blue actions | A |
| https://www.masterclass.com/ | Instructor presence, dark framing and bold typography | B |
| https://www.medbridge.com/ | Specialist education positioning, expert profiles, serif headline hierarchy | A and C |
| https://www.onepeloton.com/ | Prominent action, course categories and membership entry | D |

Keep remains the user's earlier product reference. No fresh Keep visual review is claimed. Competitor logos, photos, testimonials, ratings and course assets were not copied.

## Verification and remaining review

All 86 automated tests pass: the existing 78 plus eight design scenarios covering the gallery, switching, learner state, permission behavior, unavailable storage, offline export and actual redesigned-palette contrast values, and restoration of the unchanged original style. Test files run sequentially because several build the same export before reading it.

Real browser preview remains blocked: the Node server prints its local URL, but the HTTP readiness request and Chrome navigation time out. The Codex preview handoff also fails. No file-URL or native-browser workaround was used. Consequently desktop/mobile rendering, overflow, native inputs and full accessibility inspection are **not visually verified**. Responsive CSS is implemented; final visual acceptance needs the user to open the export or a working supported preview.

The existing private Site identity is preserved. This task supplies design alternatives and does not claim a successful deployment or change site audience. Instructor-photo reuse status remains as recorded in INSTRUCTOR_SOURCES.md.

The user subsequently requested the original version shown in their screenshot as an additional choice. The user clarified that E must keep the original palette and design unchanged. Selecting E disables only the A-D presentation stylesheet; the original base and admin styles remain active. The original hero markup is retained. Comparison controls have their own stylesheet, so A-D and the selector remain available.
