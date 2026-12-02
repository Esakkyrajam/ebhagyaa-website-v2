import Link from 'next/link';
import {services,industries,locations,slug} from './data';
import {articles} from './blog-data';

const icons={
'Meta Ads & Lead Generation':'target','Social Media Management':'users','Brand Identity':'sparkles','Graphic Design':'palette',
'Reels & Video Editing':'play','Website Development':'globe','Local SEO':'map','Google Ads':'trending',
'WhatsApp Marketing':'chat','Business Automation':'workflow'};
const paths={
target:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
users:<><circle cx="9" cy="7" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 4a3 3 0 0 1 0 6m2 10v-2a6 6 0 0 0-3-5"/></>,
sparkles:<><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></>,
palette:<><path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1.2-3.6 2 2 0 0 1 1.2-3.6H19a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/></>,
play:<><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4z"/></>,
globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 0 0 18M12 3a15 15 0 0 1 0 18"/></>,
map:<><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></>,
trending:<><path d="m3 17 6-6 4 4 8-8m-6 0h6v6"/></>,
chat:<><path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.4L3 20l1.2-4.5A8.5 8.5 0 1 1 20 11.5Z"/></>,
workflow:<><rect x="2" y="3" width="7" height="6" rx="1"/><rect x="15" y="15" width="7" height="6" rx="1"/><path d="M9 6h6a3 3 0 0 1 3 3v6M6 9v8a2 2 0 0 0 2 2h7"/></>
};
function Icon({name}){return <svg className="service-svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]||paths.sparkles}</svg>;}
const images=[
{title:'Construction',img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=720&q=80',desc:'Build trust and connect with serious project enquiries.'},
{title:'Real Estate',img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=720&q=80',desc:'Help property seekers discover the right listings.'},
{title:'Retail',img:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=720&q=80',desc:'Bring nearby customers closer to your store.'},
{title:'Food & Restaurants',img:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=720&q=80',desc:'Showcase food experiences and build local demand.'}
];
export default function Home(){return <main>
<section className="home-hero">
 <div className="home-hero-inner"><div className="home-hero-copy">
 <span className="home-kicker"><span className="home-kicker-dot"/> DIGITAL GROWTH PARTNER · SOUTH TAMIL NADU</span>
 <h1>Think Big.<br/><span>Grow Big.</span></h1>
 <p className="home-lead">Your business has a story worth sharing. We help you reach the right people through creative branding, smart marketing and meaningful digital experiences.</p>
 <p className="home-tamil" lang="ta">உங்க Business-ஐ அடுத்த Level-க்கு கொண்டு போகலாம்!</p>
 <div className="home-actions"><Link href="/contact-us" className="button">Let's grow your business <span aria-hidden="true">↗</span></Link><Link href="/services" className="home-secondary">Explore our services <span aria-hidden="true">→</span></Link></div>
 <div className="home-location"><span className="home-pin">●</span> Based in Tirunelveli · Serving South Tamil Nadu</div>
 </div>
 <div className="home-hero-photo"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1300&q=85" alt="Professionals working together on a business marketing strategy" fetchPriority="high"/><div className="home-photo-note"><span className="home-note-icon"><Icon name="trending"/></span><div><strong>Creative thinking.</strong><small>Practical business growth.</small></div></div></div></div>
 </section>
 <section className="home-intro"><div><span className="home-label">WHO WE ARE</span><h2>Big ambitions deserve<br/><em>a powerful presence.</em></h2></div><div><p>At EBHAGYAA, we work with ambitious local businesses to create strong brands, engaging content and marketing that connects with real customers.</p><Link className="home-text-link" href="/about-us">Get to know us ↗</Link></div></section>
 <section className="home-services"><div className="home-section-head"><div><span className="home-label">OUR EXPERTISE</span><h2>Everything your business<br/>needs to grow.</h2></div><Link className="home-text-link" href="/services">All services ↗</Link></div><div className="home-service-grid">{services.map((s,i)=><Link className="home-service-card" href={'/services/'+slug(s)} key={s}><span className="home-service-icon"><Icon name={icons[s]}/></span><span className="home-service-number">{String(i+1).padStart(2,'0')}</span><h3>{s}</h3><span className="home-service-arrow" aria-hidden="true">↗</span></Link>)}</div></section>
 <section className="home-industries"><div className="home-section-head"><div><span className="home-label">INDUSTRIES WE SERVE</span><h2>Built for businesses<br/>like yours.</h2></div><p>From neighborhood shops to growing companies, we help brands show up with confidence.</p></div><div className="home-industry-grid">{images.map(item=><article key={item.title} className="home-industry-card"><img src={item.img} alt={item.title+' business environment'} loading="lazy"/><div className="home-industry-overlay"><h3>{item.title}</h3><p>{item.desc}</p></div></article>)}</div><p className="home-more-industries">Also supporting {industries.filter(x=>!images.some(y=>y.title===x)).join(' · ')}.</p></section>
 <section className="home-locations"><div><span className="home-label">LOCAL ROOTS, BIG VISION</span><h2>Rooted in the South.<br/><em>Ready to help you grow.</em></h2><p>We understand the opportunities and challenges of growing a local business in southern Tamil Nadu.</p></div><div className="home-location-grid">{locations.map(s=><Link href={'/locations/'+slug(s)} key={s}><span aria-hidden="true">⌖</span>{s}<span aria-hidden="true">↗</span></Link>)}</div></section>
 <section className="home-insights"><div className="home-section-head"><div><span className="home-label">THE GROWTH HUB</span><h2>Ideas that make<br/>business sense.</h2></div><Link className="home-text-link" href="/blogs">Explore all articles ↗</Link></div><div className="home-insight-grid">{articles.slice(0,3).map(a=><Link className="home-insight-card" href={'/blogs/'+a.slug} key={a.slug}><span className="home-label">{a.category}</span><h3>{a.title}</h3><span className="home-text-link">Read article →</span></Link>)}</div></section>
 <section className="home-final-cta"><div><span className="home-label">START A CONVERSATION</span><h2>Your next chapter<br/>starts here.</h2><p>Tell us what you're building. Let's find a way to grow it together.</p></div><Link className="button" href="/contact-us">Get a free consultation ↗</Link></section>
 </main>;}