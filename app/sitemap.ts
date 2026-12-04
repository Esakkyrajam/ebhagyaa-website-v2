import {articles} from './blog-data';
import {services,industries,locations,slug} from './data';
import type {MetadataRoute} from 'next';

const base = 'https://ebhagyaa.com';
export default function sitemap(): MetadataRoute.Sitemap {
 const paths = [
  '', '/about-us', '/services', '/industries', '/blogs', '/contact-us', '/terms', '/privacy-policy', '/locations',
  ...services.map((s: string) => '/services/' + slug(s)),
  ...industries.map((s: string) => '/industries/' + slug(s)),
  ...locations.map((s: string) => '/locations/' + slug(s)),
  ...articles.map((a: {slug: string}) => '/blogs/' + a.slug)
 ];
 const lastModified = new Date();
 return paths.map(path => ({
  url: base + path,
  lastModified,
  changeFrequency: path.startsWith('/blogs/') ? 'monthly' as const : 'weekly' as const,
  priority: path === '' ? 1 : path.startsWith('/blogs/') ? 0.7 : 0.8
 }));
}
