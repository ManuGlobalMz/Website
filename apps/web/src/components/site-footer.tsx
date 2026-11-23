import { Link } from 'react-router';
import { ArrowUpRight, Mail } from 'lucide-react';
import { agencyName, contactEmail } from '@/data/agency';
import { mailtoHref } from '@/lib/contact-links';
export function SiteFooter(){return <footer className="site-footer"><div className="footer-top"><div><Link className="wordmark" to="/"><ArrowUpRight/>{agencyName}</Link><p>Good marketing. Real direction.<br/>For ministries, businesses and NGOs.</p><a className="footer-email" href={mailtoHref({email:contactEmail})}><Mail size={16}/>{contactEmail}</a></div><div className="footer-links">{['Services','Portfolio','Pricing','About','Contact'].map(x=><Link key={x} to={`/${x.toLowerCase()}`}>{x}</Link>)}</div><Link className="footer-call" to="/contact">Let’s talk growth <ArrowUpRight/></Link></div><div className="footer-bottom"><span>© 2026 {agencyName}. All rights reserved.</span><div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms</Link></div></div></footer>}
