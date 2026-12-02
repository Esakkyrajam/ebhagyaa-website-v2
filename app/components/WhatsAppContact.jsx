'use client';
import {useState} from 'react';
import {services} from '../data';

const whatsappNumber = (process.env.NEXT_PUBLIC_EBHAGYAA_WHATSAPP_NUMBER || '917550001275').replace(/\D/g, '');
const budgets=['Below ₹5,000','₹5,000 – ₹10,000','₹10,000 – ₹20,000','₹20,000 – ₹50,000','Above ₹50,000','Not decided'];
export default function WhatsAppContact(){
 const [error,setError]=useState('');
 function submit(event){
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  if(!/^\d{10,15}$/.test(whatsappNumber)){
   setError('WhatsApp contact number is not configured yet. Please contact EBHAGYAA directly.');
   return;
  }
  const val=k=>String(data.get(k)||'').trim();
  const msg=['Hello EBHAGYAA! 👋','I would like to discuss digital marketing for my business.','',
   'Name: '+val('name'),'Business: '+val('business'),'Location: '+val('location'),
   'Service: '+val('service'),'Monthly Budget: '+val('budget'),
   'Message: '+(val('message')||'Please contact me.'),'','Sent from ebhagyaa.com'];
  const url='https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(msg.join('\n'));
  window.location.assign(url);
 }
 return <form className="contact-form" onSubmit={submit}>
 <p>Fill in the details below. Clicking the button opens WhatsApp with your enquiry ready to send. Nothing is saved to a database.</p>
 <div className="form-grid">
  <label>Your Name *<input name="name" required maxLength={100} autoComplete="name" placeholder="Your full name"/></label>
  <label>Business Name *<input name="business" required maxLength={120} placeholder="Your business name"/></label>
  <label>Business Location *<input name="location" required maxLength={120} placeholder="Tirunelveli, Thoothukudi..."/></label>
  <label>Required Service *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s}>{s}</option>)}<option>Not sure / Multiple services</option></select></label>
  <label>Monthly Marketing Budget *<select name="budget" required defaultValue=""><option value="" disabled>Select your budget</option>{budgets.map(s=><option key={s}>{s}</option>)}</select></label>
  <label>Additional Details<textarea name="message" rows={4} maxLength={1000} placeholder="Tell us what you need"/></label>
 </div>
 {error&&<p className="form-error" role="alert">{error}</p>}
 <button className="button" type="submit">Continue to WhatsApp →</button>
 <p className="form-note">WhatsApp opens with the message; you must tap Send to submit it. WhatsApp handles the message according to its privacy policies.</p>
 </form>;
}