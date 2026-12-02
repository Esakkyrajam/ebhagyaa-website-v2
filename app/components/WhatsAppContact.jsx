'use client';
import {useState} from 'react';
import {services} from '../data';

const phone = (process.env.NEXT_PUBLIC_EBHAGYAA_WHATSAPP_NUMBER || '917550001275').replace(/\D/g,'');
export default function WhatsAppContact(){
 const [error,setError] = useState('');
 function handleSubmit(event){
  event.preventDefault();
  setError('');
  if(!/^\d{10,15}$/.test(phone)){setError('WhatsApp is temporarily unavailable. Please call +91 75500 01275.');return;}
  const fields=new FormData(event.currentTarget);
  const read=k=>String(fields.get(k)||'').trim();
  const message=[
   'Hello EBHAGYAA! 👋',
   'I would like to discuss digital marketing for my business.',
   '',
   'Name: '+read('name'),
   'Business: '+read('business'),
   'Service: '+read('service'),
   ...(read('message')?['Message: '+read('message')]:[]),
   '',
   'Enquiry via EBHAGYAA website'
  ].join('\n');
  window.location.assign('https://wa.me/'+phone+'?text='+encodeURIComponent(message));
 }
 return <form className="premium-contact-form" onSubmit={handleSubmit}>
  <div className="premium-contact-form-header"><span className="contact-form-kicker">YOUR NEXT STEP STARTS HERE</span><h2>Tell us a little<br/>about your business.</h2><p>Just a few details and we'll take the conversation to WhatsApp.</p></div>
  <div className="premium-contact-fields">
   <label htmlFor="contact-name">Your name <span>*</span></label>
   <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} placeholder="How should we call you?" required/>
   <label htmlFor="contact-business">Business name <span>*</span></label>
   <input id="contact-business" name="business" type="text" maxLength={120} placeholder="Your business / brand name" required/>
   <label htmlFor="contact-service">What can we help with? <span>*</span></label>
   <select id="contact-service" name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{services.map(s=><option key={s} value={s}>{s}</option>)}<option value="Not sure yet">Not sure yet — let's discuss</option></select>
   <label htmlFor="contact-message">Anything else? <small>(optional)</small></label>
   <textarea id="contact-message" name="message" maxLength={750} rows={3} placeholder="Share your goal in a sentence or two..."/>
  </div>
  {error&&<p className="contact-form-error" role="alert">{error}</p>}
  <button type="submit" className="premium-contact-submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
  <p className="premium-contact-disclaimer">WhatsApp opens with your enquiry ready to send. Please tap <strong>Send</strong> there to contact us. No database is used.</p>
 </form>;
}