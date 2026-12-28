# TraCkO₂ web redesign and Next.js pilot

Proposal for ticket 18. The current visual direction has not been accepted. Keep ticket 19 content intact during design review. This proposal leaves the [current architecture](education/ARCHITECTURE.md) in production.

## One journey to review

Local Chrome, Indonesian, visual inspection only. At 1200 × 800 the catalog stacks Education, Katalog course, search and three equally weighted cards above an abrupt dark section. The reader moves account actions to another row and puts a large title before the activity. At 390 × 800 the electricity case wraps language controls onto another line and shows equal energy bars after the prediction form. The local Tracker session endpoint was unavailable. No signed-in behavior was observed.

Use a single editorial layout with warm paper, ink-green type and lime for the changing quantity. Keep Inter, Lucide, existing brand assets and [semantic tokens](../src/styles/tokens.css). Reserve dark surfaces for experiments. Use dividers and alignment to group readings. Avoid a separate card around each paragraph.

1. **Catalog** — Lead with a working preview of the electricity comparison. Show two equal 1 kWh inputs and ask which produces more emissions. Choosing a prediction opens the case with that choice retained and editable. A returning reader gets a prominent resume link with the actual chapter instead. Keep all courses searchable beneath it. Move the unrelated long-form section behind its own link.
2. **Case** — Keep the same brand, catalog link, language and Education account positions. On desktop put the question and choices beside the figure. On narrow screens use one compact header, question, figure and stacked controls. Show the prediction and comparison together after submission. Keep the energy inputs visible and reveal emissions on a separate zero-based scale with numerical labels and units. Never animate energy into emissions on a shared axis.
3. **Explore** — Let the learner change a shared kWh value after predicting. Recompute both estimates locally using the same sourced factors and rounding rules. Label the 2024 data, geography, assumptions and source beside the result. Offer reset and a next lesson. On return to the catalog show the saved checkpoint. Never infer completion from opening a page.

Use a brief 180–250 ms transition between chart values and immediate text updates. Announce the result once on commit. Support number entry, keyboard, touch, visible focus, reduced motion and a text comparison. Preserve the current choice across language changes. No autoplay, simulated live counters or invented activity.

## Proposed runtime and ownership

| Layer | Choice | Responsibility |
| --- | --- | --- |
| Web | Next.js App Router, React, strict TypeScript | Shared Education layout and prerendered public pages. Client components only for controls, chart state, session and resume. |
| Content | Existing course registry, trusted local MDX, KaTeX | Compile at build time. Validate stable IDs, translations, source years and units. Keep ID, EN and zh-CN. |
| UI | CSS Modules over existing tokens, native controls, SVG, Lucide | Compose SiteHeader, LearningLayout, PredictionForm and ComparisonFigure. Use CSS for motion. |
| Domain | Existing JS functions behind typed interfaces | Resolve lessons, validate checkpoints and calculate estimates without React or network dependencies. |
| Services | Existing Supabase JS, Postgres and Edge Function | Separate Education identity from Tracker identity. Keep existing schema and account flows. |
| Delivery | npm, Vercel, GitHub Actions | Separate pilot build and preview checks. No production cutover during review. |
| Quality | Existing node:test, TypeScript, ESLint, Playwright, axe, Lighthouse | Unit and contract tests, browser flows, accessibility checks and comparable performance traces. |

Keep app routes thin. Put shared composition in components, exercises and pure state transitions in features, external adapters in services. Import shared source through a narrow entry point with no Alpine initialization or Vite-only globals. Keep transient input in React, shareable location in the URL and persisted position in the existing progress adapter. Avoid a second state store.

## Data contracts

| Consumer | Existing interface | Failure behavior |
| --- | --- | --- |
| Catalog and case | Build-time course data and versioned grid factors | Reject missing factors during build. Keep the previous reviewed dataset. |
| Guest resume | tracko2-learning-progress via [learning-progress](../src/features/learning-progress.js) | Use memory if storage is blocked. Do not promise persistence. |
| Education account | Supabase Auth session, latest education_progress row, save_education_progress RPC via [education-progress](../src/services/education-progress.js) | Keep lessonId, version, position and revision. Preserve per-user pending writes and conflict handling. Show retry without blocking reading. |
| Tracker | GET /auth/session, POST /auth/logout, GET /v1/dashboard, POST /v1/pairing, DELETE /v1/devices/{id} | Preserve [proxy rules](../vercel.json), private no-store responses, session cookies and existing visible-tab refresh. Show last successful sync on stale data. |

No new API is needed for this journey. Keep personal state out of shared page caches. Never send exercise text or Tracker history to a chart provider. A future current-grid view would need independently verified coverage for both locations, licensing, cost limits, matching units, timestamps and a stale state. Keep it separate from the reproducible 2024 lesson.

## Migration decision and rollback

Vite can deliver the entire visual design. Next.js earns its maintenance cost if shared routing, layout and prerendering simplify subsequent course work. A React island in Vite remains the fallback. The current app has multiple HTML entries, so inventory build-time HTML substitutions and locale links before applying the [Vite migration guide](https://nextjs.org/docs/app/guides/migrating/from-vite).

1. Review desktop and mobile designs for first visit, prediction, revealed result and resume. Capture a Vite baseline for initial JS, reading time to first visible text and interaction latency.
2. Start with failing tests for prediction handoff, equal energy, factor calculations, reset and resume. Build only catalog → electricity case → resume in an isolated Next app. Use fixture accounts on isolated origins. For same-origin testing route a dedicated pilot prefix and its assets to Next, following [multi-zone guidance](https://nextjs.org/docs/app/guides/multi-zones). Leave legacy HTML routes, language queries, anchors, downloads and API paths untouched.
3. Compare both builds under the same browser and network conditions. Check 320, 390 and 1440 px in all languages, keyboard and touch, reduced motion, deep links, blocked storage, offline writes, conflicts and sign-out. Verify anonymous HTML contains readable lesson text. Require an explanation for any performance regression and a user decision on the rendered journey.
4. If accepted, move the remaining courses, then calculator and public pages. Leave Tracker last, pending real device pairing and session regression checks. Remove old routes only after equivalent links and redirects pass. Roll back by disabling the pilot routing and returning to the Vite entry points. No data migration is proposed.

[Spesifikasi pelaksanaan](WEB-SPEC.md) · [Stack dan alat](WEB-STACK.md) · [Tiket](../ROADMAP.md)
