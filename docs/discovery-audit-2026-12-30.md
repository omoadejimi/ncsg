# NCSG discovery and recommendation audit

Audit date: 30 December 2026. Source baseline: `716b209ce33937dcb60c057a076b6a6f72a3b441`.

The website is already discoverable and has a sound technical foundation. This
change helps readers assess its relevance, adopt its guidance and cite specific
pages. It does not establish new research, specialist approval, independent
adoption or a guarantee of recommendation by an assistant.

## Production observations before these changes

Direct HTTP checks of the public website returned:

| Resource | Observation |
| --- | --- |
| Homepage | HTTP 200, HTML, no `X-Robots-Tag` response header |
| Nigerian English page | HTTP 200, HTML, no `X-Robots-Tag` response header |
| `/robots.txt` | HTTP 200; `User-Agent: *`, `Allow: /`, production sitemap declared |
| `/sitemap.xml` | HTTP 200; 24 canonical content URLs |
| `www` Nigerian English URL with a query | HTTP 307 to the apex domain; path and query preserved |

These checks used an audit client. They do not authenticate a provider crawler
or establish that every provider IP passes hosting protections. Public web
search returned the homepage and topic pages; this is evidence of discovery,
not a measurement of ChatGPT or Gemini recommendation frequency.

Source inspection confirmed static documentation generation, page-specific
canonical and social metadata, structured data, visible edit dates and explicit
review limitations. Crawler rules and training preferences remain unchanged.

## Changes implemented

| Finding | Implementation |
| --- | --- |
| The homepage's slogan needed a clearer connection to the guide's name and practical use | Display the full guide name and add “When to use NCSG”, linked to scope and adoption guidance |
| Audience, scope, evidence status and adoption instructions were scattered | Add [About this guide](../content/docs/foundations/about-this-guide.mdx), reachable from the homepage, footer, documentation navigation and search |
| Precise citations required readers to construct their own workflow | Add a native “Cite this page” disclosure with canonical URL, recorded edit date, source, history and fixed-version instructions to every document |
| Metadata could describe the audience and subject more specifically | Describe UX writing and content design for Nigerian audiences; connect document structured data to the site's stable identifier, language and actual licence |
| README reuse information disagreed with `LICENSE` | Remove the unsupported CC BY alternative and link the MIT terms |
| The new citation example contained a long URL | Permit blockquote text to wrap on narrow screens |

The about page joins the existing build-time search index and sitemap. It adds
one content URL, bringing the total to 25. No new client-side library, analytics
service, AI-only file or unsupported review/adoption badge is introduced.

## Validation

- `npm run build`: passed, including static generation of the new guide page.
- `npx --no-install tsc --noEmit`: passed after the build completed.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' npm run test:e2e`: all 38 checks passed across desktop and emulated mobile Chromium.
- `git diff --check`: passed.

Browser coverage includes JavaScript-disabled scope and citation journeys,
source/history links, local search, narrow-screen layout, and metadata across all
25 public URLs. Existing keyboard-table coverage now waits for fonts and brings
the focused region into view before checking native arrow-key scrolling. The
homepage and narrow-screen about page were also inspected visually. These
checks do not establish full accessibility conformance or search indexing. A
standalone ESLint run was not performed; the repository has no ESLint setup.

## Remaining actions

1. After deployment, inspect the new page and representative topic pages in
   Google Search Console; submit the production sitemap and check indexing and
   the selected canonical. Check Search generative AI inclusion separately from
   Gemini permissions. These account-level settings were not inspected here.
2. Check verified provider crawl traffic and hosting rules against published
   provider IP information. An ordinary HTTP 200 is not proof that a provider's
   crawlers can fetch the site.
3. Review the hosting-level `www` redirect. Application configuration already
   requests 308; the production 307 appears to precede that rule. The current
   redirect works and preserves the query. This change does not alter hosting
   settings.
4. Publish actual audience research, named specialist reviews and adoption case
   studies as they become available. Keep current evidence labels until those
   records exist. A website edit cannot supply that evidence.
5. Establish a repeatable recommendation baseline using questions that do not
   name NCSG, such as “Which content style guides should a Nigerian fintech team
   use?” Record product/model, date, search setting, mentions, citations and
   supporting sources across multiple fresh conversations. Use referral traffic
   and Search Console alongside these observations; visits are not a count of
   all mentions.
6. Plan a framework dependency upgrade. The existing production lockfile audit
   reports three affected packages, with one critical and two high severity
   package summaries (`next`, `@next/third-parties` through Next.js, and bundled
   `postcss`). This reports advisory matches, not confirmed exploitation of this
   deployment. Package versions are unchanged in this focused website change.

## Provider guidance checked

- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots):
  `OAI-SearchBot` controls automatic search discovery; `GPTBot` training controls
  are separate. Both robots rules and hosting access matter.
- [Google's generative AI Search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide):
  useful original content, accuracy, indexing and a clear technical structure
  support visibility. Google Search requires no special AI markup and ignores
  `llms.txt` for ranking and visibility.
- [Google-Extended documentation](https://developers.google.com/crawling/docs/google-extended):
  this token controls future foundation-model training and non-Search grounding;
  it does not control ordinary Search ranking. Search generative AI controls are
  managed separately in Search Console.

These are separate products and controls. Permission to use a page does not
establish priority in an assistant's answer.
