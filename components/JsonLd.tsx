import { ldJson } from '@/lib/seo';

/** Structured data for search engines (see lib/seo.ts). */
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}
