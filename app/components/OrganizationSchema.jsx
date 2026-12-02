export default function OrganizationSchema(){
 const organization={
  '@context':'https://schema.org',
  '@type':'Organization',
  '@id':'https://ebhagyaa.com/#organization',
  name:'EBHAGYAA',
  url:'https://ebhagyaa.com',
  slogan:'THINK BIG. GROW BIG.',
  description:'Digital marketing and creative services for businesses in Tirunelveli and South Tamil Nadu.',
  telephone:'+91-75500-01275',
  areaServed:[
   { '@type':'AdministrativeArea',name:'Tirunelveli, Tamil Nadu, India'},
   { '@type':'AdministrativeArea',name:'Thoothukudi, Tamil Nadu, India'},
   { '@type':'AdministrativeArea',name:'Tenkasi, Tamil Nadu, India'},
   { '@type':'AdministrativeArea',name:'Kanyakumari, Tamil Nadu, India'},
   { '@type':'AdministrativeArea',name:'Madurai, Tamil Nadu, India'},
   { '@type':'AdministrativeArea',name:'Virudhunagar, Tamil Nadu, India'}
  ],
  contactPoint:{
   '@type':'ContactPoint',
   telephone:'+91-75500-01275',
   contactType:'customer service',
   availableLanguage:['English','Tamil'],
   areaServed:'IN'
  }
 };
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,'\\u003c')}}/>;
}