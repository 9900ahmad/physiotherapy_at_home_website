import { CATEGORY_HUBS, getCategoryHubByPath } from '../data/categories';
import { ALL_CONDITIONS, getConditionByPath } from '../data/conditionsIndex';
import { AREA_FAQS, BRAND, HOME_FAQS, HUB_GUIDES, PATIENT_GUIDES, SITE_ORIGIN } from '../data/patientGuides';
import { SPECIALTY_PHOTOS } from '../components/ConditionPhoto';
type JsonLd=Record<string,unknown>;
export interface SeoPayload {title:string;description:string;canonicalPath:string;ogType:'website'|'article';image:string;robots:string;jsonLd:JsonLd[]}
const context='https://schema.org';
const SITE_ID=SITE_ORIGIN+'/#website';
const ORG_ID=SITE_ORIGIN+'/#organization';
const defaultImage=SPECIALTY_PHOTOS['spinal-care'].src;
const org:JsonLd={'@context':context,'@type':'Organization','@id':ORG_ID,name:BRAND,url:SITE_ORIGIN+'/',logo:SITE_ORIGIN+'/physiotherapy-at-home-logo.png',areaServed:{'@type':'AdministrativeArea',name:'South Delhi, Delhi, India'}};
const website:JsonLd={'@context':context,'@type':'WebSite','@id':SITE_ID,name:BRAND,url:SITE_ORIGIN+'/',publisher:{'@id':ORG_ID}};
const faq=(faqs:{question:string;answer:string}[]):JsonLd=>({'@context':context,'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))});
const crumb=(items:[string,string][]):JsonLd=>({'@context':context,'@type':'BreadcrumbList',itemListElement:items.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:SITE_ORIGIN+path}))});
const service=(name:string,path:string):JsonLd=>({'@context':context,'@type':'Service','@id':SITE_ORIGIN+path+'#service',name,serviceType:'Home physiotherapy',provider:{'@id':ORG_ID},areaServed:{'@type':'AdministrativeArea',name:'South Delhi, Delhi, India'},url:SITE_ORIGIN+path});
export const ROUTES=['/','/conditions/','/south-delhi-service-areas/','/book-home-visit/',...CATEGORY_HUBS.map(h=>h.path),...ALL_CONDITIONS.map(c=>c.canonicalPath)];
export function normalizePath(path:string){return path==='/'?'/':'/'+path.replace(/^\/+|\/+$/g,'')+'/'}
export function getSeo(path:string):SeoPayload {
 const p=normalizePath(path); const c=getConditionByPath(p),h=getCategoryHubByPath(p);
 let title='',description='',image=defaultImage,ogType:SeoPayload['ogType']='website',robots='index, follow',extra:JsonLd[]=[];
 if(c){const g=PATIENT_GUIDES[c.slug]; title=c.metaTitle;description=c.metaDescription;image=SPECIALTY_PHOTOS[c.category].src;ogType='article';extra=[crumb([['Home','/'],[c.categoryName,c.categoryHubPath],[c.shortTitle,p]]),faq(g.faqs),{'@context':context,'@type':'MedicalWebPage','@id':SITE_ORIGIN+p+'#page',url:SITE_ORIGIN+p,name:g.title,description,isPartOf:{'@id':SITE_ID},publisher:{'@id':ORG_ID},citation:g.sources.map(s=>s.url)}];}
 else if(h){const g=HUB_GUIDES[h.slug]; title=g.title;description=g.description;image=SPECIALTY_PHOTOS[h.slug].src;extra=[crumb([['Home','/'],[h.name,p]]),faq(g.faqs),service(h.name,p)];}
 else if(p==='/'){title='Physiotherapy at Home in South Delhi | Home Rehab';description='Home physiotherapy in South Delhi for back and knee pain, stroke recovery, sports injuries and after surgery. Explore patient guides and prepare an assessment.';extra=[faq(HOME_FAQS),service('Physiotherapy at home in South Delhi','/')];}
 else if(p==='/conditions/'){title='Physiotherapy Conditions: Symptoms & Home Recovery';description='Browse 30 physiotherapy condition guides for back pain, joint pain, stroke, sports injury, surgery and elderly mobility. Find warning signs and next steps.';extra=[crumb([['Home','/'],['Condition guides',p]]),{'@context':context,'@type':'ItemList',itemListElement:ALL_CONDITIONS.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.shortTitle,url:SITE_ORIGIN+c.canonicalPath}))}];}
 else if(p==='/south-delhi-service-areas/'){title='Home Physiotherapy Service Areas in South Delhi';description='Explore physiotherapy home visit areas including Saket, Greater Kailash, Hauz Khas and Defence Colony. Confirm the address, availability, access and fees.';extra=[crumb([['Home','/'],['Service areas',p]]),faq(AREA_FAQS)];}
 else if(p==='/book-home-visit/'){title='Prepare a Home Physiotherapy Visit | South Delhi';description='Prepare your home physiotherapy assessment details and preferred visit time. Details stay on your device; confirm your appointment separately.';extra=[crumb([['Home','/'],['Prepare visit',p]])];}
 else {title='Page not found | '+BRAND;description='This page does not exist. Browse the physiotherapy condition guides or homepage.';robots='noindex, follow';}
 return {title,description,canonicalPath:p,ogType,image,robots,jsonLd:[org,website,...extra]};
}
export function seoTags(s:SeoPayload):[string,string,string][] {
 return [['name','description',s.description],['name','robots',s.robots],['property','og:type',s.ogType],['property','og:site_name',BRAND],['property','og:title',s.title],['property','og:description',s.description],['property','og:url',SITE_ORIGIN+s.canonicalPath],['property','og:image',SITE_ORIGIN+s.image],['name','twitter:card','summary_large_image'],['name','twitter:title',s.title],['name','twitter:description',s.description],['name','twitter:image',SITE_ORIGIN+s.image]];
}
export function applySeoHead(s:SeoPayload){
 document.title=s.title;
 for(const [attr,key,value] of seoTags(s)){let el=document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.append(el);}el.content=value;}
 let canonical=document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}canonical.href=SITE_ORIGIN+s.canonicalPath;
 document.head.querySelectorAll('script[data-dynamic-seo],meta[name="keywords"]').forEach(e=>e.remove());
 for(const schema of s.jsonLd){const script=document.createElement('script');script.type='application/ld+json';script.dataset.dynamicSeo='true';script.textContent=JSON.stringify(schema);document.head.append(script);}
}
