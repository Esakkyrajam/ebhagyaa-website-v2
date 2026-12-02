export const locationData=[
{
slug:'tirunelveli',name:'Tirunelveli',region:'Tamil Nadu',
intro:'Local-first digital marketing support for Tirunelveli businesses looking to build visibility, generate enquiries and communicate their services more clearly.',
context:'From shops around Palayamkottai to construction and service businesses serving the wider Tirunelveli district, customers compare businesses online before they call or visit.',
segments:['Construction and interiors','Retail and local shops','Automobile and EV dealers','Education and professional services'],
ideas:['Build a Google Business Profile with accurate opening hours, categories and customer-facing information.','Use simple Tamil and English creatives that make offers, locations and next steps immediately clear.','Run service-area focused campaigns with WhatsApp or lead-form enquiries, then measure qualified conversations.'],
questions:[['Can you help my business get enquiries from Tirunelveli?','We can discuss local advertising, search visibility, content and a practical follow-up flow based on your services and available budget. Results vary.'],['Do you work with Palayamkottai businesses?','Yes. We can discuss marketing for businesses in Palayamkottai and the wider Tirunelveli area.']]
},
{
slug:'thoothukudi',name:'Thoothukudi',region:'Tamil Nadu',
intro:'Digital marketing and content support for Thoothukudi businesses that want to reach nearby customers and explain their products and services online.',
context:'Food delivery, retail, service and growing local brands often need clear product information, useful ordering details and dependable enquiry handling.',
segments:['Food, delivery and restaurants','Local retail and services','Construction and home services','Growing product brands'],
ideas:['Show practical product information, delivery areas and ordering steps in posts and landing pages.','Test local awareness ads and WhatsApp enquiry journeys rather than assuming every engagement leads to a sale.','Use authentic photos and regularly updated business details to establish trust.'],
questions:[['Can you market a food business in Thoothukudi?','We can plan locally relevant content, customer enquiry flows and advertising options based on your delivery area and business goals.'],['Is ad spend included?','Advertising platform budgets are quoted separately unless a written proposal specifically includes them.']]
},
{
slug:'tenkasi',name:'Tenkasi',region:'Tamil Nadu',
intro:'A practical digital marketing approach for Tenkasi businesses seeking stronger local discovery and clearer customer communication.',
context:'For businesses serving Tenkasi and nearby towns, visibility in relevant local searches and clear contact information can help potential customers decide whom to approach.',
segments:['Home services and construction','Retail and neighbourhood stores','Education and coaching','Fitness and local services'],
ideas:['Keep Google Business Profile details accurate for locations and actual operating areas.','Publish service explanations that answer real local customer questions.','Track calls and WhatsApp enquiries to assess which channels are useful.'],
questions:[['Can you target customers around Tenkasi?','We can discuss geographic targeting and appropriate creative messaging based on your real service coverage.'],['Do you create Tamil content?','Tamil-friendly messaging can be included based on your brand needs and agreed scope.']]
},
{
slug:'nagercoil',name:'Nagercoil',region:'Kanyakumari district, Tamil Nadu',
intro:'Creative and performance-focused digital marketing support for businesses serving Nagercoil and surrounding parts of Kanyakumari district.',
context:'A useful local marketing plan should reflect whether customers are looking for a showroom, a consultation, a nearby service or a product they can enquire about online.',
segments:['Retail and showrooms','Construction and interiors','Professional and education services','Restaurants and fitness'],
ideas:['Align campaigns with actual service and delivery locations.','Make enquiry buttons, business details and service pages easy to use on a mobile phone.','Create trust-building content that explains real work without fabricated outcomes.'],
questions:[['Do you serve businesses in Nagercoil?','We can discuss remote and locally coordinated digital marketing services for businesses in Nagercoil.'],['Which channel should I start with?','That depends on your customer journey: local search, social content or paid campaigns may each play a different role.']]
},
{
slug:'madurai',name:'Madurai',region:'Tamil Nadu',
intro:'Digital marketing strategy, content creation and web presence planning for Madurai businesses looking to stand out in a competitive market.',
context:'Customers in a large business market like Madurai may research multiple providers. Clear positioning, credible proof and a good mobile enquiry process matter.',
segments:['Construction and interiors','Retail and product brands','Education and services','Food and hospitality'],
ideas:['Explain what makes your offering different through honest, specific content.','Create location-appropriate service pages and optimise discovery on relevant platforms.','Test lead quality and follow-up processes before increasing advertising budgets.'],
questions:[['Can EBHAGYAA work with a Madurai company?','Yes, contact us to discuss your needs and delivery arrangements.'],['Can you guarantee Google rank one?','No ethical agency can guarantee a search position. We focus on useful content, technical SEO and measurable improvements.']]
},
{
slug:'virudhunagar',name:'Virudhunagar',region:'Tamil Nadu',
intro:'Local-search, social-content and enquiry-focused marketing support for Virudhunagar businesses with clear growth goals.',
context:'Local product and service providers benefit from accurate online information and content that makes it easy for customers to ask the right questions.',
segments:['Trading and retail businesses','Construction and home services','Education and coaching','Automobile and product businesses'],
ideas:['Clarify products, availability and contact options on your website or business profile.','Choose campaigns based on real customer intent and reachable locations.','Review enquiries, response times and conversion quality rather than likes alone.'],
questions:[['Can you promote my business around Virudhunagar?','We can review the exact areas you serve and recommend suitable marketing channels.'],['What does a first consultation cover?','We typically discuss your services, intended customers, goals and a practical next step.']]
}
];
export const findLocation=slug=>locationData.find(x=>x.slug===slug);
