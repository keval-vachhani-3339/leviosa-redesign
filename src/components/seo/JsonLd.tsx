/**
 * Renders schema.org structured data. Search engines and AI assistants read it to know what the page is about
 * (a company, a software product, a team, questions and answers). `<` is escaped so content can't close the tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
