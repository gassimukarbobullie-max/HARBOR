# HARBOR V4 — requested corrections

- Removed all seeded example freelancer profiles and project listings from runtime data. Existing browser-created user records are preserved.
- Removed example badges and example-only project messaging.
- Added GitHub, X, Instagram, Facebook, LinkedIn and personal website fields to freelancer profiles. Only valid supplied links appear publicly.
- Added freelancer profile sections for tools/software and services/capabilities.
- Added optional project cover-image upload with client-side image compression.
- Removed the floating “Better work begins…” card while preserving its background photograph.
- Changed the homepage conversation CTA background to soft green and removed active navigation underline effects.
- Kept browser-based storage; no database has been added.

## Important limitation
This version stores profile and project records in the current browser using the existing local storage layer. It is suitable for local evaluation and frontend workflow testing, but it does not synchronize records between different visitors or devices. A shared production marketplace will require a backend/database and persistent file storage later.
