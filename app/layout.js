import './style.css';
import SiteHeader from './components/SiteHeader';

export const metadata={
 title:{default:'EBHAGYAA | Digital Marketing Agency in Tirunelveli',template:'%s | EBHAGYAA'},
 description:'Digital marketing, branding and lead generation for businesses across South Tamil Nadu.'
};
export const viewport={width:'device-width',initialScale:1};
export default function Layout({children}){
 return <html lang="en"><body>
 <a className="skip-link" href="#main-content">Skip to main content</a>
 <SiteHeader/>
 <div id="main-content">{children}</div>
 <footer className="site-footer">
  <div className="site-footer-brand"><a href="/" className="brand">EBHAGYAA<small>THINK BIG. GROW BIG.</small></a><p>Digital marketing for businesses in Tirunelveli and across South Tamil Nadu.</p></div>
  <nav aria-label="Footer navigation"><a href="/about-us">About Us</a><a href="/services">Services</a><a href="/industries">Industries</a><a href="/blogs">Blogs</a><a href="/contact-us">Contact Us</a></nav>
  <div className="site-footer-bottom"><span>© {new Date().getFullYear()} EBHAGYAA</span><div><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms & Conditions</a></div></div>
 </footer>
 </body></html>;
}