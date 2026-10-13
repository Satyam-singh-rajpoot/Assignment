# Harbor — Shipping Bill workspace

A small, dependency-free frontend for creating and reviewing shipping bill drafts. Start it with `npm start` and open [http://localhost:3000](http://localhost:3000). Run the domain validation tests with `npm test`.

## What’s included

- Separate screens for the overview, bill creation, saved bills, reports and help.
- An accessible multi-section shipping bill form with field-level validation.
- Asynchronous mock services for form options and bill storage. Drafts are saved in browser `localStorage`; no customs filing or backend submission takes place.
- Sample options are kept in `src/data/mockOptions.js`, separate from UI components. Replace the service implementation in `src/services/shippingBillService.js` to connect the UI to HTTP APIs.

## Domain assumptions

This demo treats IEC as a 10-character alphanumeric code, accepts 6–8 digit HS codes, records gross and net weights in kilograms, requires net weight not to exceed gross weight, and records FOB value in INR. These are practical form assumptions, not customs advice or official validation. Confirm filing requirements with a customs broker.

## AI Usage & Approach

- **Tools used:** Copilot SDK in VS Code.
- **How they were used:** AI assistance was used to scaffold the independent UI, domain, and mock-service modules and to suggest a first-pass validation and test structure. No code or data was copied from the linked starter repository.
- **Additional workflows:** The work was reviewed in the workspace, split into browser-facing modules, and checked with Node’s built-in test runner. No third-party packages or backend services were added.
- **Your judgment:** The mock data and validation rules are deliberately modest and documented as assumptions; the interface clearly labels browser-only drafts and avoids implying that a declaration has been filed.
- **Learnings and validation:** Keeping option loading and saving behind Promise-based service functions makes the UI easier to adapt when an API is available. Validation covers required fields, identifier shapes, positive values, integer package counts and the relationship between gross and net weight. The tests run with `npm test`.
