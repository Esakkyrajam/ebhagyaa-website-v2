export default function OrganizationSchema(){
 const organization={
  '@context':'https://schema.org',
  '@type':'Organization',
  '@id':'https://ebhagyaa.com/#organization',
  name:'EBHAGYAA',
  alternateName:['ebhagyaa','E Bhagyaa','EBHAGYAA Digital Marketing'],
  logo:'https://i.pinimg.com/736x/ef/6d/06/ef6d06ce7a0d5a439a5226fb5717c613.jpg',
  image:'https://i.pinimg.com/736x/ef/6d/06/ef6d06ce7a0d5a439a5226fb5717c613.jpg',
  sameAs:['https://www.facebook.com/ebhagyaa/','https://www.instagram.com/ebhagyaa','https://www.youtube.com/@Ebhagyaa'],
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
 const website={'@context':'https://schema.org','@type':'WebSite','@id':'https://ebhagyaa.com/#website',name:'EBHAGYAA',alternateName:['ebhagyaa'],url:'https://ebhagyaa.com',publisher:{'@id':'https://ebhagyaa.com/#organization'}};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,'\\u003c')}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(website).replace(/</g,'\\u003c')}}/></>;
}