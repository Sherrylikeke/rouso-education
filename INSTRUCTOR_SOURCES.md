# Instructor profile and portrait

Reviewed: 3 December 2026. Subject: **Rouso Katsaros**. User requested a professional biography and publicly available portrait for this demo.

## Evidence used

| Source | What it supports | Treatment in the demo |
| --- | --- | --- |
| [The Art of Health practitioner profile](https://artofhealth.janeapp.com/locations/the-art-of-health/book#/staff_member/12) | Education, scope of practice and teaching described in his clinic biography; named portrait | Attribute to the clinic profile; do not imply independent university verification |
| [RCC, Sadie Signal, April 2025, page 2](https://www.rccmassage.com/uploads/upload/files/sadie-signal-5.pdf#page=2) | Student supervision, Hamilton Tiger-Cats work and a college advisory role | Preserve the publication date; do not claim a currently held team appointment |
| [OFOP committee listing](https://ofop.ca/board-of-directors/) | Education Committee listing | Say he is listed; do not invent a term of office or institutional endorsement |

No matching Wikipedia biography was found in this research. The clinic and institutional sources were used instead. Copy is paraphrased, with source links available on the profile page. No invented quotations, ratings, patient outcomes, physician title or course accreditation.

## Portrait provenance and reuse

- File: `src/assets/rouso-katsaros.jpg`, 200 x 260 pixels. Original downloaded image, without retouching.
- The public clinic page identifies the image with the exact alternative text **Rouso Katsaros**, under his named profile (staff member 12).
- Photo credit and source link appear on the instructor page. The offline export embeds the same image bytes and does not hotlink the clinic image.
- Public availability is not an open reuse license. No Creative Commons or other open license was established. This asset is included in the owner-requested prototype; obtain confirmation from Rouso/the photograph's rights holder before a public site launch or wider marketing use. Do not apply a general code license to this photo.
- Confirm final wording, current appointments, qualifications and portrait permission with Rouso before launch. Referenced organizations are not presented as platform sponsors.

## Implementation and checks

- `src/instructor.mjs`: shared homepage introduction, course instructor card and `#/instructor` page.
- Header/footer links, return-to-courses navigation, free-lesson and membership calls to action.
- `scripts/build.mjs` embeds the portrait in the standalone presentation.
- Interaction tests cover the new journey and all internal links for five demo roles. The export test checks that the embedded image matches the original file byte-for-byte.
- Real browser rendering/mobile viewport QA remains pending; see `UI_TEST_REPORT.md`.
