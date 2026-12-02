'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';

const items=[
 {label:'Home',href:'/'},
 {label:'About Us',href:'/about-us'},
 {label:'Services',href:'/services'},
 {label:'Industries',href:'/industries'},
 {label:'Clients',href:'/clients'},
 {label:'Blogs',href:'/blogs'},
 {label:'Contact',href:'/contact-us'}
];
export default function SiteHeader(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 useEffect(()=>setOpen(false),[pathname]);
 useEffect(()=>{
  function onKey(e){if(e.key==='Escape')setOpen(false);}
  window.addEventListener('keydown',onKey);
  return ()=>window.removeEventListener('keydown',onKey);
 },[]);
 return <header className="site-header">
  <div className="site-header-inner">
   <Link className="brand site-brand" href="/" aria-label="EBHAGYAA homepage" onClick={()=>setOpen(false)}>EBHAGYAA<small>THINK BIG. GROW BIG.</small></Link>
   <nav className={'site-nav'+(open?' is-open':'')} id="site-primary-nav" aria-label="Main navigation">
    {items.map(item=><Link key={item.href} href={item.href} aria-current={pathname===item.href||(item.href!=='/'&&pathname.startsWith(item.href+'/'))?'page':undefined} onClick={()=>setOpen(false)}>{item.label}</Link>)}
    <Link href="/contact-us" className="site-mobile-cta" onClick={()=>setOpen(false)}>Free consultation ↗</Link>
   </nav>
   <Link className="button site-header-cta" href="/contact-us">Free consultation <span aria-hidden="true">↗</span></Link>
   <button className="site-menu-toggle" type="button" aria-controls="site-primary-nav" aria-expanded={open} aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(v=>!v)}>
    {open?<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 5 19 19M19 5 5 19"/></svg>:<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}
   </button>
  </div>
 </header>
}