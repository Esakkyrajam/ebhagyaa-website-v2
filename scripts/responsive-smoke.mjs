import { chromium } from 'playwright';

const base='http://127.0.0.1:3000';
const pages=['/','/about-us','/services','/services/meta-ads-and-lead-generation','/services/content-creation','/industries','/industries/construction','/clients','/blogs','/blogs/digital-marketing-tirunelveli-small-business-guide','/contact-us','/terms','/privacy-policy','/locations/tirunelveli','/locations/thoothukudi','/locations/madurai'];
const sizes=[{width:375,height:812,name:'mobile'},{width:768,height:1024,name:'tablet'},{width:1280,height:800,name:'desktop'}];
const browser=await chromium.launch({headless:true});
let errors=0;
try{
 for(const size of sizes){
  const context=await browser.newContext({viewport:{width:size.width,height:size.height},deviceScaleFactor:1});
  const page=await context.newPage();
  for(const route of pages){
   const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});
   const code=response?.status();
   await page.evaluate(()=>document.fonts.ready);
   const result=await page.evaluate(()=>({
    vw:document.documentElement.clientWidth,
    doc:document.documentElement.scrollWidth,
    body:document.body.scrollWidth,
    images:[...document.querySelectorAll('img')].filter(el=>!el.getAttribute('alt')).length,
    canonical:document.querySelector('link[rel="canonical"]')?.getAttribute('href')||null,
    description:document.querySelector('meta[name="description"]')?.getAttribute('content')||null,
    schema:document.querySelectorAll('script[type="application/ld+json"]').length
   }));
   const expectedCanonical='https://ebhagyaa.com'+(route==='/'?'/':route);
   const requireCanonical=route!=='/clients';
   if(code!==200||result.doc>result.vw+2||result.body>result.vw+2||result.images>0||!result.description||(requireCanonical&&result.canonical!==expectedCanonical)||result.schema===0){
    console.error('FAIL',size.name,route,{code,...result});errors++;
   } else console.log('PASS',size.name,route);
  }
  if(size.name!=='desktop'){
   await page.goto(base,{waitUntil:'domcontentloaded'});
   const toggle=page.getByRole('button',{name:'Open navigation'});
   if(await toggle.count()===0){console.error('Missing mobile menu',size.name);errors++}
   else {
    await toggle.click();
    const expanded=await page.getByRole('button',{name:'Close navigation'}).getAttribute('aria-expanded');
    const visible=await page.getByRole('navigation',{name:'Main navigation'}).isVisible();
    if(expanded!=='true'||!visible){console.error('Mobile menu did not open',size.name);errors++}
    await page.getByRole('link',{name:'Services',exact:true}).first().click();
    try{await page.waitForURL('**/services',{timeout:10000})}catch{console.error('Mobile navigation failed',size.name,page.url());errors++}
   }
  }
  await context.close();
 }
}finally{await browser.close();}
if(errors){console.error(errors+' responsive smoke check(s) failed');process.exit(1)}
console.log('Responsive smoke checks passed');
