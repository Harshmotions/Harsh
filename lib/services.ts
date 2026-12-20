// Services copy. Edit content/services.json to change any of it.
import data from '@/content/services.json';

export interface ServicePoint {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  name: string;
  /** One or two sentences for the /services list. */
  summary: string;
  /** true: the service has its own page at /services/<slug>. */
  page: boolean;
  title?: string;
  description?: string;
  lede?: string;
  points?: ServicePoint[];
}

const content = data as unknown as {
  overview: { title: string; description: string; lede: string };
  services: Service[];
};

export const servicesOverview = content.overview;
export const services = content.services;
export const servicePages = services.filter((s) => s.page);
export const serviceBySlug = (slug: string) => servicePages.find((s) => s.slug === slug);
