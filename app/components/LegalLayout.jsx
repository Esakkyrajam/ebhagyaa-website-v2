import Link from 'next/link';
import {updated} from '../legal-content';
export default function LegalLayout({kind,title,subtitle,sections}){
 const privacy=kind==='privacy';
 return <main className="legal-page">
  <section className="legal-hero">
   <div className="legal-hero-inner">
    <div className="legal-eyebrow"><span className="legal-eyebrow-dot"/> EBHAGYAA / LEGAL INFORMATION</div>
    <h1>{title.split(' ')[0]} <em>{title.split(' ').slice(1).join(' ')}</em></h1>
    <p>{subtitle}</p>
    <div className="legal-meta"><span>Last updated: {updated}</span><span>Applies to: ebhagyaa.com</span></div>
   </div>
   <div className="legal-hero-art" aria-hidden="true"><svg viewBox="0 0 250 250" fill="none"><rect x="27" y="25" width="196" height="196" rx="35" stroke="currentColor" strokeWidth="1.2" opacity=".3"/><path d="M125 46 184 73v45c0 51-24 80-59 97-35-17-59-46-59-97V73l59-27Z" stroke="currentColor" strokeWidth="4"/>{privacy?<><rect x="97" y="113" width="56" height="48" rx="7" stroke="currentColor" strokeWidth="4"/><path d="M108 113V99a17 17 0 0 1 34 0v14" stroke="currentColor" strokeWidth="4"/><circle cx="125" cy="136" r="4" fill="currentColor"/></>:<><path d="m94 129 19 18 42-48" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></>}</svg></div>
  </section>
  <div className="legal-body">
   <aside className="legal-toc" aria-label="On this page"><div className="legal-toc-head">ON THIS PAGE</div><nav>{sections.map(s=><a href={'#'+s.id} key={s.id}>{s.title}</a>)}</nav><div className="legal-side-help"><strong>Have a question?</strong><p>Reach us directly for clarification.</p><a href="https://wa.me/917550001275" target="_blank" rel="noopener noreferrer">Contact on WhatsApp ↗</a></div></aside>
   <div className="legal-content">
    <div className="legal-notice"><span className="legal-notice-icon" aria-hidden="true">✦</span><div><strong>{privacy?'Your privacy matters.':'Clear expectations matter.'}</strong><p>{privacy?'This page explains how enquiries and website-related information may be handled.':'This page explains the general conditions for browsing our website and contacting EBHAGYAA. Paid work is covered by a separate written agreement.'}</p></div></div>
    {sections.map(section=><section className="legal-section" id={section.id} key={section.id}><h2>{section.title}</h2>{section.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</section>)}
    <div className="legal-last"><h2>We are here to help.</h2><p>Need clarification about any of these terms? Contact EBHAGYAA in Tirunelveli.</p><a className="button" href="https://wa.me/917550001275" target="_blank" rel="noopener noreferrer">Speak with us ↗</a><Link href={privacy?'/terms':'/privacy-policy'}>{privacy?'View Terms & Conditions':'View Privacy Policy'} →</Link></div>
   </div>
  </div>
 </main>
}