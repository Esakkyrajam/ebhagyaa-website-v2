import Link from 'next/link';
import WhatsAppContact from '../components/WhatsAppContact';

export const metadata={
 title:'Contact EBHAGYAA | Digital Marketing Consultation in Tirunelveli',
 description:'Talk to EBHAGYAA about Meta Ads, social media marketing, branding, websites and SEO. Send a quick WhatsApp enquiry to our Tirunelveli digital marketing team.',
 alternates:{canonical:'https://ebhagyaa.com/contact-us'}
};

function Icon({kind}){
 const shapes={
  whatsapp:<><path d="M20.5 11.8A8.5 8.5 0 0 1 8 19.1L3 20.5l1.5-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M9 8.5c.8 2.7 2.1 4.1 5 5.1l1.5-1.3 2 1.1"/></>,
  pin:<><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
  spark:<><path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></>
 };
 return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{shapes[kind]}</svg>
}
export default function ContactPage(){
 return <main className="premium-contact-page">
 <section className="premium-contact-hero">
  <div className="premium-contact-intro">
   <div className="contact-eyebrow"><span/> LET'S CONNECT · EBHAGYAA</div>
   <h1>Great things start with <em>a conversation.</em></h1>
   <p className="contact-lead">Have a business idea, a marketing challenge or plans to grow? Tell us a little about it. We're ready to listen.</p>
   <div className="contact-image-frame"><img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1100&q=85" alt="A small business team discussing ideas together, illustrative image" loading="lazy"/><div className="contact-image-label"><Icon kind="spark"/><span>THINK BIG.<br/>GROW BIG.</span></div></div>
   <div className="contact-info-grid">
    <div className="contact-info-card"><span className="contact-info-icon"><Icon kind="whatsapp"/></span><div><small>WHATSAPP / CALL</small><a href="https://wa.me/917550001275" target="_blank" rel="noopener noreferrer">+91 75500 01275</a></div></div>
    <div className="contact-info-card"><span className="contact-info-icon"><Icon kind="pin"/></span><div><small>BASED IN</small><strong>Tirunelveli, Tamil Nadu</strong><span>Serving businesses across South Tamil Nadu</span></div></div>
   </div>
  </div>
  <div className="premium-contact-form-wrap"><WhatsAppContact/></div>
 </section>
 <section className="contact-footer-strip">
  <div><span>01</span><strong>Tell us about your business</strong><small>Simple details, no lengthy forms.</small></div>
  <div><span>02</span><strong>Continue on WhatsApp</strong><small>Your message is prepared for you.</small></div>
  <div><span>03</span><strong>Let's discuss your goals</strong><small>We'll explore a practical next step together.</small></div>
 </section>
 <section className="contact-faq-strip"><div><p className="eyebrow">EXPLORE MORE</p><h2>Want to know what we do?</h2><p>Discover our services and the industries we support.</p></div><div className="contact-faq-actions"><Link href="/services">Explore services <Icon kind="arrow"/></Link><Link href="/industries">Industries we serve <Icon kind="arrow"/></Link></div></section>
 </main>;
}