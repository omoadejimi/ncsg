import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllDocs, getDocBySlug } from "@/lib/docs";
import { allNavItems } from "@/lib/navigation";
import { site } from "@/lib/site";
import Sidebar from "@/components/Sidebar";
import TableOfContents from "@/components/TableOfContents";
import { mdxComponents } from "@/components/mdx";
import { mdxOptions } from "@/lib/mdx";

interface Props {
  params: { slug: string[] };
}

/** Pre-render every documentation page at build time. */
export function generateStaticParams() {
  return getAllDocs().map((doc) => ({ slug: doc.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const doc = getDocBySlug(params.slug);
  if (!doc) return {};
  return {
    title: doc.seoTitle,
    description: doc.description,
    alternates: { canonical: doc.href },
    openGraph: {
      title: `${doc.seoTitle} — ${site.shortName}`,
      description: doc.description,
      url: `${site.url}${doc.href}`,
      type: "article",
      siteName: site.name,
      locale: site.locale,
      images: [site.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${doc.seoTitle} — ${site.shortName}`,
      description: doc.description,
      images: [site.socialImage],
    },
  };
}

export default async function DocPage({ params }: Props) {
  const doc = getDocBySlug(params.slug);
  if (!doc) notFound();

  const { content } = await compileMDX({
    source: doc.content,
    components: mdxComponents,
    options: { mdxOptions },
  });

  // Prev/next pagination from the curated navigation order
  const flatIndex = allNavItems.findIndex((item) => item.href === doc.href);
  const prev = flatIndex > 0 ? allNavItems[flatIndex - 1] : undefined;
  const next =
    flatIndex >= 0 && flatIndex < allNavItems.length - 1
      ? allNavItems[flatIndex + 1]
      : undefined;
  const section = allNavItems[flatIndex]?.section;
  const canonicalUrl = `${site.url}${doc.href}`;
  const sourcePath = `content/docs/${doc.slug.join("/")}.mdx`;
  const feedbackUrl = `${site.github}/issues/new?${new URLSearchParams({
    template: "01-feedback.yml",
    page: canonicalUrl,
  }).toString()}`;
  const editedDate = doc.updated
    ? new Intl.DateTimeFormat("en-GB", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
      }).format(new Date(`${doc.updated}T00:00:00Z`))
    : undefined;

  // Structured data: each guidance page is a TechArticle
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonicalUrl}#article`,
    headline: doc.title,
    description: doc.description,
    url: canonicalUrl,
    inLanguage: "en-NG",
    license: `${site.github}/blob/main/LICENSE`,
    ...(doc.updated ? { dateModified: doc.updated } : {}),
    isPartOf: { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url },
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_14rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Sidebar />

      <main id="main-content" tabIndex={-1} className="min-w-0 py-8 lg:px-10 lg:py-10">
        <article className="mx-auto max-w-content">
          {section && (
            <p className="text-xs font-semibold uppercase tracking-wider text-green-700 dark:text-green-500">
              {section}
            </p>
          )}
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
            {doc.title}
          </h1>
          {doc.description && (
            <p className="mt-4 text-lg leading-relaxed text-ink-soft dark:text-[#A8B3AC]">
              {doc.description}
            </p>
          )}
          <div className="mt-2">{content}</div>

          <aside aria-label="Page maintenance" className="mt-10 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft dark:border-line-dark dark:text-[#A8B3AC]">
            <p>Responsible role: {doc.owner}. <Link href="/docs/operations/governance#content-maintenance" className="underline">How maintenance works</Link>.</p>
            {doc.updated && <p>Last edited: <time dateTime={doc.updated}>{editedDate}</time>.</p>}
            <p>{doc.reviewStatus}. An edit date does not establish specialist approval.</p>
            <p>Review trigger: {doc.reviewTrigger}.</p>
          </aside>

          <details className="mt-6 border border-line p-4 text-sm leading-relaxed dark:border-line-dark">
            <summary className="cursor-pointer font-semibold">Cite this page</summary>
            <p className="mt-3 break-words">
              Nigerian Content Style Guide contributors. “{doc.title}.” {site.name}.
              {editedDate ? ` Last edited ${editedDate}.` : ""}{" "}
              <a href={canonicalUrl} className="text-green-700 underline underline-offset-4 dark:text-green-500">
                {canonicalUrl}
              </a>
              . Add the date you accessed this page.
            </p>
            <p className="mt-3">
              For a fixed version, open the page history, choose a commit and use its permanent
              file link. See{" "}
              <Link href="/docs/foundations/about-this-guide#cite-a-page-and-identify-its-version" className="text-green-700 underline underline-offset-4 dark:text-green-500">
                citation and reuse guidance
              </Link>.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <a href={`${site.github}/blob/main/${sourcePath}`} className="text-green-700 underline underline-offset-4 dark:text-green-500">
                  View page source
                </a>
              </li>
              <li>
                <a href={`${site.github}/commits/main/${sourcePath}`} className="text-green-700 underline underline-offset-4 dark:text-green-500">
                  View page history
                </a>
              </li>
            </ul>
          </details>

          {/* Prev / next pagination */}
          <nav
            aria-label="Previous and next pages"
            className="mt-16 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 dark:border-line-dark"
          >
            {prev ? (
              <Link
                href={prev.href}
                className="group rounded-sm border border-line p-4 hover:border-green-600 dark:border-line-dark"
              >
                <span className="text-xs text-ink-mute dark:text-[#8FA097]">← Previous</span>
                <span className="mt-1 block font-semibold group-hover:text-green-700 dark:group-hover:text-green-500">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {next && (
              <Link
                href={next.href}
                className="group rounded-sm border border-line p-4 text-right hover:border-green-600 dark:border-line-dark"
              >
                <span className="text-xs text-ink-mute dark:text-[#8FA097]">Next →</span>
                <span className="mt-1 block font-semibold group-hover:text-green-700 dark:group-hover:text-green-500">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>

          <section aria-labelledby="page-feedback-heading" className="mt-10 border-t border-line pt-6 dark:border-line-dark">
            <h2 id="page-feedback-heading" className="text-lg font-semibold">Help improve this page</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-[#A8B3AC]">
              Report unclear wording, ask a question or tell us what would make this guidance
              more useful. You do not need to edit a file.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-[#A8B3AC]">
              Feedback and your account name are public on GitHub. A GitHub account is
              required. Leave out personal or confidential information.
            </p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
              <a href={feedbackUrl} className="font-medium text-green-700 underline underline-offset-4 dark:text-green-500">
                Give feedback on this page
              </a>
              <Link href="/docs/operations/feedback" className="font-medium text-green-700 underline underline-offset-4 dark:text-green-500">
                How feedback is handled
              </Link>
            </p>
            <p className="mt-4 text-sm text-ink-mute dark:text-[#8FA097]">
              Prefer to suggest wording?{" "}
              <a
                href={`${site.github}/edit/main/${sourcePath}`}
                className="font-medium text-green-700 underline underline-offset-4 dark:text-green-500"
              >
                Suggest an edit on GitHub
              </a>.
            </p>
          </section>
        </article>
      </main>

      <TableOfContents headings={doc.headings} />
    </div>
  );
}

