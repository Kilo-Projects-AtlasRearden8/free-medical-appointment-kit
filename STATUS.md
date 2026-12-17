# STATUS &mdash; Freebies Kit (Patient & Caregiver Organizers)

## What was built

A free, fillable, printable kit for patients and caregivers, published by Asdale Dynamics, LLC. Five organizer pages, each as Markdown (`.md`) and printable HTML (`.html`):

1. Appointment Tracker &mdash; visits, providers, what to bring, next appointment
2. Medicine List &mdash; medicines, vitamins, supplements, strengths, doses, refills
3. Symptoms Log &mdash; symptoms, severity, triggers, what helped, summary for the care team
4. Questions for the Doctor &mdash; questions by category, answer space, after-visit notes
5. Insurance Card Log &mdash; coverage, copays, member IDs, additional cards, pharmacy

Plus `kit/index.md` (overview with working local links to every page), `README.md` with a Usage section and copy-paste commands, an MIT `LICENSE`, `idea.md`, an automated test suite (`test/kit.test.js`, run with `npm test` / `node --test`), and `package.json`.

## How to run it

Open any `kit/*.html` file in a web browser, fill in the fields on screen, then print (browser Print or the "Print this sheet" button). Print view hides buttons and sizes pages for Letter paper. Markdown files can be read or printed directly.

```
# Open a page
open kit/appointment-tracker.html        # macOS
start kit\appointment-tracker.html       # Windows
xdg-open kit/appointment-tracker.html    # Linux

# Run the test suite
npm test
```

No install, no build step, no network, no secrets.

## Verification results

- `npm test`: 8 tests, 8 pass, 0 fail (valid HTML structure, print CSS, fillable fields, Asdale Dynamics credit, not-medical-advice notice, copyright year, local links resolve, README Usage section, LICENSE copyright line, no stubs/TODOs/placeholders)
- All 5 HTML + 5 Markdown pages exist and open
- All local links in Markdown files resolve to existing files
- LICENSE contains exactly: Copyright (c) 2026 Asdale Dynamics, LLC
- README credits Asdale Dynamics, LLC
- No `.github/workflows`, no remote repos, nothing pushed

## Known gaps

- Each Markdown doc is ~470-500 words; they are complete fillable forms with instructions and tips, not long-form guides. The quality-gate 3000+ word condition applies to guides; this is a kit of printable forms kept intentionally small per scope.
- No automated HTML rendering/linting beyond the structural tests in `test/kit.test.js`.
- Printed pages may contain personal information; keep them private &mdash; nothing is uploaded or stored online.
