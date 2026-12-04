import './style.css';
import './brand-social.css';
import './social-links.css';
import SiteHeader from './components/SiteHeader';
import OrganizationSchema from './components/OrganizationSchema';

export const metadata={
 title:{default:'EBHAGYAA – Digital Marketing Agency in Tirunelveli',template:'%s | EBHAGYAA'},
 description:'EBHAGYAA offers digital marketing, content creation, Meta Ads, branding, SEO and website development for businesses in Tirunelveli and South Tamil Nadu.',
 metadataBase:new URL('https://ebhagyaa.com'),
 alternates:{canonical:'https://ebhagyaa.com/'},
 openGraph:{siteName:'EBHAGYAA',type:'website',locale:'en_IN',title:'EBHAGYAA | Digital Marketing & Content Creation in Tirunelveli',description:'Creative content, Meta Ads, SEO and digital marketing for businesses in South Tamil Nadu.',url:'https://ebhagyaa.com',images:[{url:'https://i.pinimg.com/736x/ef/6d/06/ef6d06ce7a0d5a439a5226fb5717c613.jpg',alt:'EBHAGYAA official logo'}]},
 twitter:{card:'summary_large_image',images:['https://i.pinimg.com/736x/ef/6d/06/ef6d06ce7a0d5a439a5226fb5717c613.jpg']},
 robots:{index:true,follow:true}
};
export const viewport={width:'device-width',initialScale:1};
export default function Layout({children}){
 return <html lang="en"><body>
 <a className="skip-link" href="#main-content">Skip to main content</a>
 <OrganizationSchema/>
 <SiteHeader/>
 <div id="main-content">{children}</div>
 <footer className="site-footer">
  <div className="site-footer-brand"><a href="/" className="brand">EBHAGYAA<small>THINK BIG. GROW BIG.</small></a><p>Digital marketing for businesses in Tirunelveli and across South Tamil Nadu.</p></div>
  <nav aria-label="Footer navigation"><a href="/about-us">About Us</a><a href="/services">Services</a><a href="/industries">Industries</a><a href="/locations">Locations</a><a href="/blogs">Blogs</a><a href="/contact-us">Contact Us</a></nav>
  <div className="site-footer-social" aria-label="EBHAGYAA social profiles"><a href="https://www.facebook.com/ebhagyaa" target="_blank" rel="me noopener" aria-label="EBHAGYAA on Facebook"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a><a href="https://www.instagram.com/ebhagyaa" target="_blank" rel="me noopener" aria-label="EBHAGYAA on Instagram"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a><a href="https://www.youtube.com/@ebhagyaa" target="_blank" rel="me noopener" aria-label="EBHAGYAA on YouTube"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg></a></div>
  <div className="site-footer-bottom"><span>© {new Date().getFullYear()} EBHAGYAA</span><div><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms & Conditions</a></div></div>
 </footer>
 </body></html>;
}