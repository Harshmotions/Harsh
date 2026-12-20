import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ApproachSteps from '@/components/ApproachSteps';
import JsonLd from '@/components/JsonLd';
import Container from '@/components/ui/Container';
import WorkGrid from '@/components/work/WorkGrid';
import { serviceBySlug, servicePages } from '@/lib/services';
import { site } from '@/lib/site';
import { SITE_URL, breadcrumbs, personRef } from '@/lib/seo';
import { work } from '@/lib/work';

// Only services marked "page": true in content/services.json; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  const title = s.title ?? `${s.name} | Harsh Powar`;
  const description = s.description ?? s.summary;
  const path = `/services/${s.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // Replaces the root layout's openGraph block (metadata merges shallowly), so it is complete here.
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Harsh Powar',
      url: path,
      title,
      description,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services/${s.slug}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.description ?? s.summary,
        url: `${SITE_URL}/services/${s.slug}`,
        provider: personRef,
        areaServed: 'Worldwide',
      },
      breadcrumbs([
        ['Home', '/'],
        ['Services', '/services'],
        [s.name, `/services/${s.slug}`],
      ]),
    ],
  };

  return (
    <main className="pt-28 md:pt-32 pb-16 min-h-screen">
      <JsonLd data={structured} />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 font-body text-xs uppercase tracking-[0.2em] text-text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-text">
              {s.name}
            </li>
          </ol>
        </nav>
        <h1
          className="font-display font-bold text-text mb-6"
          style={{ fontSize: 'clamp(44px, 7.5vw, 104px)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
        >
          {s.name}
          <span style={{ color: 'var(--accent)' }}>.</span>
        </h1>
        <p className="font-body text-text-muted max-w-2xl" style={{ fontSize: '1.0625rem' }}>
          {s.lede ?? s.summary}
        </p>

        {s.points && s.points.length > 0 && (
          <ul className="mt-12 md:mt-16 grid gap-4 md:grid-cols-3">
            {s.points.map((p) => (
              <li
                key={p.title}
                className="rounded-2xl p-6 md:p-7"
                style={{ background: 'var(--surface)', border: '1px solid rgba(79,142,247,0.14)' }}
              >
                <h2 className="font-display font-semibold text-text text-xl leading-tight">{p.title}</h2>
                <p className="mt-3 font-body text-text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        )}

        {work.length > 0 && (
          <section aria-labelledby="work-title" className="mt-20 md:mt-28">
            <h2 id="work-title" className="font-display font-bold text-text mb-8 md:mb-10" style={{ fontSize: 'clamp(32px, 4vw, 52px)', letterSpacing: '-0.02em' }}>
              Recent work
            </h2>
            <WorkGrid items={work} whatsappNumber={site.whatsappNumber} />
          </section>
        )}

        <section aria-labelledby="process-title" className="mt-20 md:mt-28">
          <h2 id="process-title" className="font-display font-bold text-text mb-8" style={{ fontSize: 'clamp(32px, 4vw, 52px)', letterSpacing: '-0.02em' }}>
            How it works
          </h2>
          <ApproachSteps steps={site.approachSteps} />
        </section>

        <div className="mt-16 md:mt-20 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/#contact"
            className="font-body text-sm font-medium px-5 py-2.5 rounded-full transition-opacity hover:opacity-85"
            style={{ background: 'rgba(255,107,43,0.12)', border: '1px solid rgba(255,107,43,0.40)', color: 'var(--cta)' }}
          >
            Get in touch →
          </Link>
          <Link href="/services" className="font-body text-sm text-text-muted hover:text-accent transition-colors">
            All services →
          </Link>
        </div>
      </Container>
    </main>
  );
}
