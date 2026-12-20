import type { Metadata } from 'next';
import Link from 'next/link';
import ApproachSteps from '@/components/ApproachSteps';
import JsonLd from '@/components/JsonLd';
import Container from '@/components/ui/Container';
import { services, servicesOverview } from '@/lib/services';
import { site } from '@/lib/site';
import { SITE_URL, breadcrumbs, personRef } from '@/lib/seo';

const { title: TITLE, description: DESCRIPTION } = servicesOverview;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/services' },
  // Replaces the root layout's openGraph block (metadata merges shallowly), so it is complete here.
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Harsh Powar',
    url: '/services',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/opengraph-image'] },
};

export default function ServicesPage() {
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      ...services.map((s) => ({
        '@type': 'Service',
        name: s.name,
        serviceType: s.name,
        description: s.summary,
        provider: personRef,
        areaServed: 'Worldwide',
        ...(s.page ? { url: `${SITE_URL}/services/${s.slug}` } : {}),
      })),
      breadcrumbs([
        ['Home', '/'],
        ['Services', '/services'],
      ]),
    ],
  };

  return (
    <main className="pt-28 md:pt-32 pb-16 min-h-screen">
      <JsonLd data={structured} />
      <Container>
        <p className="font-body text-text-muted text-xs uppercase tracking-[0.2em] mb-4">On retainer or per project</p>
        <h1
          className="font-display font-bold text-text mb-6"
          style={{ fontSize: 'clamp(48px, 8vw, 110px)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
        >
          Services<span style={{ color: 'var(--accent)' }}>.</span>
        </h1>
        <p className="font-body text-text-muted max-w-2xl mb-12 md:mb-16" style={{ fontSize: '1.0625rem' }}>
          {servicesOverview.lede}
        </p>

        <ul className="grid gap-4 md:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.slug}
              id={s.slug}
              className="flex flex-col rounded-2xl p-6 md:p-7"
              style={{ background: 'var(--surface)', border: '1px solid rgba(79,142,247,0.14)' }}
            >
              <span className="font-body text-xs tabular-nums" style={{ color: 'var(--accent)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 className="mt-3 font-display font-semibold text-text text-2xl leading-tight">{s.name}</h2>
              <p className="mt-3 mb-6 font-body text-text-muted">{s.summary}</p>
              <Link
                href={s.page ? `/services/${s.slug}` : '/#contact'}
                className="mt-auto font-body text-sm text-text hover:text-accent transition-colors"
              >
                {s.page ? 'See the work →' : 'Ask about it →'}
              </Link>
            </li>
          ))}
        </ul>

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
          <Link href="/work" className="font-body text-sm text-text-muted hover:text-accent transition-colors">
            See all work →
          </Link>
        </div>
      </Container>
    </main>
  );
}
