import Link from 'next/link';
import {services,industries,locations,slug} from './data';
import {articles} from './blog-data';
export const metadata={title:'Digital Marketing & Content Creation in Tirunelveli | EBHAGYAA',description:'EBHAGYAA provides digital marketing, Meta Ads, content creation, branding, websites and local SEO for businesses across South Tamil Nadu.',alternates:{canonical:'https://ebhagyaa.com/'}};
const photos={
 hero:'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',
 store:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
 property:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
 restaurant:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
 transport:'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=80'
};
const paths={
 target:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
 chart:<><path d="M3 3v18h18"/><path d="m7 15 4-4 3 2 5-7"/></>,
 palette:<><circle cx="12" cy="12" r="9"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="10" r="1"/><path d="M13 17c0-2 2-2 3-1"/></>,
 monitor:<><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
 globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 6-5 12 0 18M12 3c5 6 5 12 0 18"/></>,
 video:<><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
 message:<><path d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.7-4.4a8.5 8.5 0 1 1 15.3-5.1Z"/></>,
 layers:<><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 18l9 5 9-5"/></>,
 zap:<><path d="m13 2-9 11h7l-1 9 10-12h-7V2Z"/></>,
 arrow:<><path d="M5 12h14m-6-6 6 6-6 6"/></>
};
function Icon({name,size=26}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.zap}</svg>}
const serviceIcons=['target','chart','palette','palette','video','monitor','search','globe','message','layers','video'];
const featured=[{title:'Retail & Local Shops',photo:photos.store},{title:'Construction & Property',photo:photos.property},{title:'Food & Restaurants',photo:photos.restaurant},{title:'Automobile & EV',photo:photos.transport}];
export default function Home(){return <main>
<section className="eh-hero"><div className="eh-hero-copy"><p className="eyebrow">TIRUNELVELI · SOUTH TAMIL NADU</p><h1>Make your brand <em>impossible to ignore.</em></h1><p>Smart digital marketing, compelling content and stronger online visibility for businesses ready to grow.</p><div className="eh-actions"><Link className="button" href="/contact-us">Let's talk growth <Icon name="arrow" size={18}/></Link><Link className="eh-secondary" href="/services">Explore services <Icon name="arrow" size={17}/></Link></div><p className="eh-tamil" lang="ta">உங்கள் வணிகத்தின் வளர்ச்சிக்கு ஒரு புதிய தொடக்கம்.</p></div><div className="eh-hero-visual"><img src={photos.hero} alt="Business professionals collaborating in a modern workspace, representative imagery" fetchPriority="high"/><div className="eh-floating"><span className="eh-mini-icon"><Icon name="chart" size={22}/></span><div><strong>Digital-first growth</strong><small>Strategy • Creativity • Results</small></div></div></div></section>
<section className="eh-section-intro"><p className="eyebrow">WHAT WE BRING TO THE TABLE</p><h2>Everything your business needs to <em>move forward.</em></h2><p>From the first impression to the next enquiry, our services work together to build a better customer journey.</p><div className="eh-services">{services.map((service,i)=><Link className="eh-service" href={'/services/'+slug(service)} key={service}><span className="eh-service-icon"><Icon name={serviceIcons[i]}/></span><h3>{service}</h3><span className="eh-service-action">Explore service <Icon name="arrow" size={17}/></span></Link>)}</div></section>
<section className="eh-industry-wrap"><div className="eh-section-head"><div><p className="eyebrow">INDUSTRIES WE UNDERSTAND</p><h2>Built for local businesses.<br/><em>Made for big ambitions.</em></h2></div><p>Practical marketing ideas tailored to the way real businesses attract, convince and serve their customers.</p></div><div className="eh-industry-grid">{featured.map((item,i)=><div className="eh-industry-card" key={item.title}><img src={item.photo} alt={item.title+' representative business photograph'} loading="lazy"/><div className="eh-industry-shade"><span>0{i+1}</span><h3>{item.title}</h3></div></div>)}</div><div className="eh-industry-tags">{industries.map(industry=><span key={industry}>{industry}</span>)}</div></section>
<section className="eh-about-teaser"><div className="eh-about-art"><div className="eh-about-letter">THINK<span>↗</span></div><div className="eh-about-caption">THINK BIG. GROW BIG.</div></div><div><p className="eyebrow">MEET EBHAGYAA</p><h2>Small businesses deserve <em>bold thinking.</em></h2><p>We're a Tirunelveli-focused digital marketing agency helping ambitious businesses across South Tamil Nadu build their presence and reach the customers who matter.</p><Link href="/about-us" className="eh-text-link">Get to know us <Icon name="arrow" size={18}/></Link></div></section>
<section><div className="eh-section-head"><div><p className="eyebrow">LOCAL KNOWLEDGE. BIGGER VISION.</p><h2>Growing across <em>South Tamil Nadu.</em></h2></div><p>Our regional focus starts with Tirunelveli and extends to businesses we can genuinely support.</p></div><div className="eh-location-list">{locations.map(place=><Link key={place} href={'/locations/'+slug(place)}><Icon name="globe" size={19}/>{place}<Icon name="arrow" size={17}/></Link>)}</div></section>
<section className="eh-journal"><div className="eh-section-head"><div><p className="eyebrow">THE EBHAGYAA GROWTH HUB</p><h2>Insights worth <em>putting to work.</em></h2></div><Link className="eh-text-link" href="/blogs">Explore all articles <Icon name="arrow" size={18}/></Link></div><div className="eh-journal-grid">{articles.slice(0,3).map(article=><Link className="eh-journal-card" key={article.slug} href={'/blogs/'+article.slug}><span>{article.category}</span><h3>{article.title}</h3><p>{article.description}</p><strong>Read article <Icon name="arrow" size={17}/></strong></Link>)}</div></section>
<section className="eh-final-cta"><div><p className="eyebrow">LET'S CREATE YOUR NEXT CHAPTER</p><h2>Have a business?<br/><em>Let's make it grow.</em></h2><p>Tell us what you're building. We'll help you explore the right next step.</p></div><Link className="button" href="/contact-us">Start a conversation <Icon name="arrow" size={18}/></Link></section>
</main>}