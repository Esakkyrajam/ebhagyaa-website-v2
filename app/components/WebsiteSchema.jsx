export default function WebsiteSchema(){
 const website={'@context':'https://schema.org','@type':'WebSite','@id':'https://ebhagyaa.com/#website',name:'EBHAGYAA',alternateName:['ebhagyaa'],url:'https://ebhagyaa.com',publisher:{'@id':'https://ebhagyaa.com/#organization'}};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(website)}}/>;
}
