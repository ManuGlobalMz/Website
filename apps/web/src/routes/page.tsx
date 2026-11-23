import type { Route } from './+types/page';
import { seo } from '@/lib/seo';
import { pages, agencyName, spaImage } from '@/data/agency';
import { Services } from '@/components/home/services';
import { Portfolio } from '@/components/home/portfolio';
import { ContactForm } from '@/components/contact/contact-form';
import { PageContent } from '@/components/pages/page-content';
import { CallToAction } from '@/components/home/call-to-action';
export function loader({params}:Route.LoaderArgs){const page=params.page || '';if(!pages[page])throw new Response('Not found',{status:404});return {page,content:pages[page]};}
export function meta({matches,location,loaderData}:Route.MetaArgs){return seo({matches,location},{title:`${loaderData?.content.eyebrow || 'Not found'} | ${agencyName}`,description:loaderData?.content.intro || 'The requested page could not be found.',image:spaImage,jsonLd:loaderData?.page==='services' ? {'@context':'https://schema.org','@type':'Service',name:'Digital marketing for ministries, businesses and NGOs',provider:{'@type':'Organization',name:agencyName},areaServed:'Worldwide'} : undefined});}
export default function Page({loaderData}:Route.ComponentProps){const {page,content}=loaderData;const [lead,...more]=content.title.split(/(?<=\.)\s+/);const rest=more.join(' ');return <main><section className="page-intro"><div className="page-intro-inner"><p className="eyebrow">{content.eyebrow}</p><h1>{lead}{rest && <> <em>{rest}</em></>}</h1><div className="page-intro-foot"><p>{content.intro}</p></div></div></section>{page==='services' ? <Services detailed/> : page==='portfolio' ? <Portfolio/> : page==='contact' ? <ContactForm/> : <PageContent page={page}/>} {!['contact','terms','privacy-policy'].includes(page) && <CallToAction/>}</main>}
