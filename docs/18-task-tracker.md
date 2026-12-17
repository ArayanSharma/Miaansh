# 18. Development acceptance tracker

Snapshot for 17 December 2026. The original planning phases have been replaced by checks against the working applications. This tracker groups the audit into **48 acceptance items**. Each item has equal weight. Business acceptance and checks requiring a real provider or device remain open. Counting them separately avoids implying that passing the test suite releases all content.

## Existing functionality confirmed in this review — 22

| Group | Items checked | Count |
| --- | --- | ---: |
| Public templates | Home, About, Services listing, Gallery, Blogs listing, article details, missing-page view | 7 |
| Published service routes | Helicopter charter, wedding, election, private charters | 4 |
| Admin and API | Session lifecycle, profile, page editing, section visibility, banner management, FAQ management, category management, Tiptap article updates, general Contacts, newsletter consent and opt-outs, enquiry status and notes | 11 |

## Corrected and verified — 11

| Item | Prior condition | Evidence after correction |
| --- | --- | --- |
| Service directory | Obsolete footer destinations | Four published links, eleven in the expanded fixture |
| Page navigation | Hidden links and configurable slugs could conflict | Alias, visibility and protected slug checks |
| Related articles | Current article could fill its own slot | Three eligible records yield two alternatives on the article page |
| Featured content | Empty featured selections | Approved article and four published services selected in development |
| Charter preselection | Missing service context | CTA opened home form with matching service |
| Form reliability | Optional numeric fields blocked writes, retries could duplicate enquiries | Both forms persisted, concurrent retries returned one reference, unrated testimonial accepted |
| Media archive | Removal disabled | Unused record archived and referenced record rejected in isolation |
| Image descriptions | Missing alt text | Reviewed 48 assets and eight gallery entries, preserved decorative empty alt |
| Search visibility | Incomplete sitemap, social metadata and indexing controls | Combined feed, global and per-record exclusions, robots build and browser metadata checks |
| Development dependencies | Watcher dependency advisories | Server audit clear after moving to Node watch mode |
| Developer handover | Obsolete scaffold and setup instructions | Readmes, feature guides, acceptance record and manager guide reconciled |

## Outstanding — 15

| Owner | Acceptance needed | Count |
| --- | --- | ---: |
| Business | Seven draft services. See the [per-service register](19-manager-handover.md#service-register) | 7 |
| Business | Confirm phone and email, office hours and map, social and WhatsApp ownership, legal documents | 4 |
| Manager | Review design against approved references and confirm acceptance of the implemented CMS scope | 2 |
| QA | Production volume verification and broad physical-device/accessibility testing | 2 |

**33 of 48 items verified (68.75%).** This is an acceptance checklist, not a percentage of code written. Google Analytics, Search Console, Business Profile, domain, hosting, DNS, SSL and deployment have no weight here. No social accounts were created.
