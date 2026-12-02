import {articles} from './blog-data';
import {services,industries,locations,slug} from './data';
const base='https://ebhagyaa.com';
export default function sitemap(){const paths=['','/about-us','/services','/industries','/clients','/blogs','/contact-us','/locations',...services.map(s=>'/services/'+slug(s)),...industries.map(s=>'/industries/'+slug(s)),...locations.map(s=>'/locations/'+slug(s)),...articles.map(a=>'/blogs/'+a.slug)];return paths.map(path=>({url:base+path,changeFrequency:path.startsWith('/blogs/')?'monthly':'weekly',priority:path===''?1:path.startsWith('/blogs/')?.7:.8}));}