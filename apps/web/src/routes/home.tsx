import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero } from '@/components/home/hero';
import { AudienceMarquee } from '@/components/home/audience-marquee';
import { Services } from '@/components/home/services';
import { Portfolio } from '@/components/home/portfolio';
import { Testimonials } from '@/components/home/testimonials';
import { CallToAction } from '@/components/home/call-to-action';
import { agencyName, spaImage } from '@/data/agency';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:`More Customers. Less Guesswork. | ${agencyName}`,description:'Ads, creative, websites and short-form video for ministries, businesses and NGOs internationally. Find a clearer route to customer enquiries with a free strategy call.',image:spaImage,jsonLd:[{'@context':'https://schema.org','@type':'WebSite',name:agencyName},{'@context':'https://schema.org','@type':'Organization',name:agencyName,areaServed:'Worldwide'}]});}
export default function HomePage(){return <main><Hero/><AudienceMarquee/><Services/><Portfolio/><Testimonials/><CallToAction/></main>}
