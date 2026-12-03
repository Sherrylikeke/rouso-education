# Contributor instructions

Read README.md and MEMORY.md before changing this project. Preserve user-authored instructions and the difference between demo and production.

- Prefer focused, maintainable components and explicit service interfaces for auth, catalog, entitlements, media and commerce.
- Do not add real payments or collect credentials in a simulated demo.
- Production authorization belongs on the server for every protected resource and admin action.
- Keep subscription, purchase and manual entitlements independent; test expiry and refund effects.
- Validate payment webhooks, deduplicate events and reconcile provider state. Redirects never confer access.
- Store media privately; never commit secrets, personal data, email exports or unapproved course assets.
- Use fictional demo members and visibly label placeholder video and illustrative prices.
- Do not invent instructor credentials, ratings, testimonials, accreditation or treatment efficacy.
- Verify current provider documentation before selecting integrations; keep secrets outside Git.
- Maintain responsive accessible layouts and clear free/member/purchase labels.
- Run checks appropriate to changes; report what was actually verified.
- Update MEMORY.md after meaningful work with status, next steps and blockers.
