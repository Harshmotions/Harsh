// Structured data (schema.org JSON-LD) shared by the pages. The person is the site's one
// professional identity: "Motion Designer" is the only job title used anywhere.
import { CONTACT_EMAIL, site } from '@/lib/site';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.motionbyharsh.com';

export const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Harsh Powar',
  alternateName: 'Harshwardhan Powar',
  jobTitle: 'Motion Designer',
  url: `${SITE_URL}/`,
  email: `mailto:${CONTACT_EMAIL}`,
  knowsAbout: ['Motion design', 'Performance ads', 'SaaS motion graphics', 'Adobe After Effects'],
  sameAs: [site.instagramUrl, 'https://shop.motionbyharsh.com/', 'https://motionbyharsh.gumroad.com'],
};

/** A short reference to the person, for pages that describe something he made. */
export const personRef = { '@type': 'Person', name: person.name, url: person.url };

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Harsh Powar',
  publisher: { '@id': person['@id'] },
};

export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can't end the tag. */
export const ldJson = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
