import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/JsonLd';
import WorkPlayer from '@/components/work/WorkPlayer';
import { site } from '@/lib/site';
import { SITE_URL, breadcrumbs, personRef } from '@/lib/seo';
import {
  formatDuration,
  isoDuration,
  mediaUrl,
  ratioLabel,
  work,
  workBySlug,
  workDescription,
  workUploadDate,
} from '@/lib/work';

// One page per piece, built at deploy time. A slug that isn't in content/work.json is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = workBySlug(slug);
  if (!item) return {};
  const title = `${item.title} Motion Design | Harsh Powar`;
  const description = workDescription(item);
  const path = `/work/${item.slug}`;
  const image = {
    url: mediaUrl(item.poster),
    width: item.width,
    height: item.height,
    alt: `${item.title}, motion design by Harsh Powar`,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // Replaces the root layout's openGraph block (metadata merges shallowly), so it is complete here.
    openGraph: {
      type: 'video.other',
      locale: 'en_IN',
      siteName: 'Harsh Powar',
      url: path,
      title,
      description,
      images: [image],
      videos: [{ url: mediaUrl(item.hd), width: item.width, height: item.height, type: 'video/mp4' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function WorkPiecePage({ params }: Props) {
  const { slug } = await params;
  const item = workBySlug(slug);
  if (!item) notFound();

  const i = work.indexOf(item);
  const prev = work[(i - 1 + work.length) % work.length];
  const next = work[(i + 1) % work.length];
  const description = workDescription(item);
  const uploadDate = workUploadDate(item);
  const url = `${SITE_URL}/work/${item.slug}`;
  const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    `Hi Harsh, I saw "${item.title}" on your site and I'd like something like it.`,
  )}`;

  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: item.title,
        description,
        thumbnailUrl: [mediaUrl(item.poster)],
        ...(uploadDate ? { uploadDate } : {}),
        duration: isoDuration(item.duration),
        contentUrl: mediaUrl(item.hd),
        width: item.width,
        height: item.height,
        creator: personRef,
      },
      breadcrumbs([
        ['Home', '/'],
        ['Work', '/work'],
        [item.title, `/work/${item.slug}`],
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
              <Link href="/work" className="hover:text-accent transition-colors">
                Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-text">
              {item.title}
            </li>
          </ol>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-14">
          <WorkPlayer item={item} />

          <div className="lg:sticky lg:top-32">
            <h1
              className="font-display font-bold text-text"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
            >
              {item.title}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h1>
            <p className="mt-5 font-body text-text-muted" style={{ fontSize: '1.0625rem' }}>
              {description}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 font-body text-sm" style={{ borderColor: 'var(--border)' }}>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-text-muted">Format</dt>
                <dd className="mt-1 text-text tabular-nums">{ratioLabel(item.width, item.height)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-text-muted">Length</dt>
                <dd className="mt-1 text-text tabular-nums">{formatDuration(item.duration)}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs uppercase tracking-[0.2em] text-text-muted">Made by</dt>
                <dd className="mt-1 text-text">Harsh Powar, motion designer</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm font-medium px-5 py-2.5 rounded-full transition-opacity hover:opacity-85"
                style={{ background: 'rgba(255,107,43,0.12)', border: '1px solid rgba(255,107,43,0.40)', color: 'var(--cta)' }}
              >
                Start a project like this →
              </a>
              <Link href="/services/saas-motion-graphics" className="font-body text-sm text-text-muted hover:text-accent transition-colors">
                SaaS motion graphics →
              </Link>
            </div>
          </div>
        </div>

        {work.length > 1 && (
          <nav
            aria-label="More work"
            className="mt-16 md:mt-24 grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-t pt-6 font-body text-sm"
            style={{ borderColor: 'var(--border)' }}
          >
            <Link href={`/work/${prev.slug}`} className="text-text-muted hover:text-accent transition-colors">
              ← {prev.title}
            </Link>
            <Link href="/work" className="text-text hover:text-accent transition-colors">
              All work
            </Link>
            <Link href={`/work/${next.slug}`} className="justify-self-end text-right text-text-muted hover:text-accent transition-colors">
              {next.title} →
            </Link>
          </nav>
        )}
      </Container>
    </main>
  );
}
