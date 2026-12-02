const site='https://ebhagyaa.com';
const safeJSON=value=>JSON.stringify(value).replace(/</g,'\\u003c');
export default function SeoSchema(){
 const organization={
  '@context':'https://schema.org',
  '@type':'Organization',
  '@id':site+'/#organization',
  name:'EBHAGYAA',
  url:site,
  description:'Digital marketing, content creation and branding agency based in Tirunelveli, Tamil Nadu, India.',
  telephone:'+91-75500-01275',
  areaServed:[
   { '@type':'Place',name:'Tirunelveli, Tamil Nadu, India'},
   { '@type':'Place',name:'Thoothukudi, Tamil Nadu, India'},
   { '@type':'Place',name:'Tenkasi, Tamil Nadu, India'},
   { '@type':'Place',name:'Nagercoil, Tamil Nadu, India'},
   { '@type':'Place',name:'Madurai, Tamil Nadu, India'},
   { '@type':'Place',name:'Virudhunagar, Tamil Nadu, India'}
  ],
  contactPoint:{'@type':'ContactPoint',telephone:'+91-75500-01275',contactType:'sales',availableLanguage:['English','Tamil']}
 };
 const website={
  '@context':'https://schema.org',
  '@type':'WebSite',
  '@id':site+'/#website',
  name:'EBHAGYAA',
  url:site,
  publisher:{'@id':site+'/#organization'},
  inLanguage:['en','ta']
 };
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJSON(organization)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJSON(website)}}/></>;
}
