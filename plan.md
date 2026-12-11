# FAQ-first support experience plan

## Goal
Replace the default customer-support chatbot with a searchable FAQ experience. Visitors enter a question and receive matching store FAQ entries, rather than generated conversational replies.

## Current implementation
- `support-chatbot/src/App.tsx` renders an always-open chat panel with starter prompts, a message log, and a composer.
- `support-chatbot/server.mjs` exposes `POST /api/chat`.
- `support-chatbot/src/supportReplies.mjs` maps shipping, returns, and order-related phrases to fixed replies; its policy details are sample content.
- `support-chatbot/src/supportReplies.test.mjs` tests those canned replies.

## Proposed change
1. **Add curated FAQ content.** Store FAQ records with stable IDs, categories, questions, answers, and searchable keywords in a local module. Keep answers maintained as store content; replace sample policy details with approved policies before launch.
2. **Add FAQ search API.** Replace `POST /api/chat` with a read-only FAQ search endpoint. Return ranked matches for a non-empty query and featured FAQs for an empty query. Validate and limit query length; return a clear empty result when nothing matches. Keep matching deterministic and local.
3. **Make FAQ search the default UI.** Replace the chat conversation panel in `support-chatbot/src/App.tsx` with a search field, suggested topics, and FAQ result cards or expandable answers. Remove the assistant persona, message bubbles, chat composer, and chat launcher. Retain the existing storefront and adapt `support-chatbot/src/App.css` for the new FAQ panel.
4. **Test and verify.** Replace the canned-response tests with coverage for matching and ranking, case/whitespace normalization, empty-query featured results, no matches, and invalid input. Run the project's tests, lint, production build, and preview HTTP smoke check.

## Scope
- Included: local searchable FAQs, query results, and loading, error, empty-query, and no-results UI states.
- Excluded: generative AI, real order/account lookup, chat history, persistence, and external search services.
- Keep `.revolte/preview.json` unchanged unless the endpoint or app start behavior needs to change.

## Acceptance criteria
- The page opens to FAQ search, not an active chat conversation.
- Submitting a query displays relevant FAQ entries from the curated source, or a clear no-match state.
- Empty search displays featured FAQs.
- Search and results are keyboard accessible and announce loading/results/errors appropriately.
- The endpoint rejects invalid or oversized queries without exposing internal errors.
- Tests cover the search and API boundary behavior; lint, build, and preview smoke checks pass.

## Assumptions and trade-offs
- “Instead of chatbot” means removing the chat UI entirely, not using FAQ search as a first response with chat fallback.
- FAQ answers are curated project content. This is more predictable and auditable than generated responses, but requires manual maintenance and cannot answer outside the published FAQs.
