export const agencyName = 'Manu Global';
export const contactEmail = 'info@manuglobal.digital';

// Replace each sample with a real client quote (with their permission), then set placeholder to false.
export const testimonials: { quote: string; name: string; role?: string; organisation: string; placeholder?: boolean }[] = [
 { quote: 'Add a short quote from New Life Hope Foundation about what it was like to work with you and what the new website has helped them do.', name: '[Client name]', role: '[Role]', organisation: 'New Life Hope Foundation', placeholder: true },
 { quote: 'Add a short quote from Nessa’s Crumb Co. about the website and how it has helped customers find the menu and place orders.', name: '[Client name]', role: 'Owner', organisation: 'Nessa’s Crumb Co.', placeholder: true }
];
export const spaImage = 'https://images.hostinger.com/efaf025e-92fd-451f-90b5-26b80feb8f8e/3f513a34-d6ec-4add-ab3e-80ac71d7ee38.png';
export const work = [
 { name: 'New Life Hope Foundation', url: 'https://newlifehope.net/', domain: 'newlifehope.net', image: '/work/newlifehope-desktop.jpg', tag: 'NGO · WEBSITE', summary: 'A website for a nonprofit in Maputo, Mozambique, with clear paths to donate, get involved and see its programmes.', alt: 'Homepage of the New Life Hope Foundation website, showing children outside and a Donate Now button' },
 { name: 'Nessa’s Crumb Co.', url: 'https://nessa-crumble-co.onrender.com/', domain: 'nessa-crumble-co.onrender.com', image: '/work/nessa-desktop.jpg', tag: 'BUSINESS · WEBSITE', summary: 'A warm, appetising website for a home bakery, built around its menu and ordering on WhatsApp.', alt: 'Homepage of the Nessa’s Crumb Co. bakery website, showing a glazed cinnamon roll and the headline Little bites. Big cravings.' }
];
export const videoWork = {
 name: 'Timeless Netiv Ministries',
 url: 'https://www.youtube.com/@timeless_netiv',
 tag: 'MINISTRY · VIDEO EDITING & ADS',
 summary: 'We edit Timeless Netiv’s YouTube series — Arrival: The Story Within The Story and the Weekly Walk — and run ads to promote the channel and reach new viewers.',
 videos: [
  { id: 'WXHB9VCTCgU', title: 'Nazareth: The Longing', series: 'Arrival — Episode 1' },
  { id: 'dB27gGq70D0', title: 'Mary', series: 'Arrival — Episode 2' },
  { id: 'T566mnA-eyg', title: 'Jesus Wants You To Be With Him', series: 'Weekly Walk — Episode 51' }
 ]
};
export const services = [
 { title: 'Meta & Google Ads', short: 'Get in front of your next customer.', text: 'Reach people ready to act, with campaigns built around your business, your area and your goals.', detail: 'Campaign strategy, audience and keyword research, tracking setup, ongoing optimisation and clear performance reporting.' },
 { title: 'Ad creatives', short: 'Make the scroll stop.', text: 'Stand-out visuals and sharp copy that give people a reason to click — not just something to look at.', detail: 'Creative concepts, static and motion ads, copy variations and testing built for Meta and Google placements.' },
 { title: 'High-converting websites', short: 'Turn clicks into conversations.', text: 'Fast, mobile-first websites that make your offer clear and the next step effortless.', detail: 'Conversion-focused structure, responsive design, clear enquiry journeys and landing pages aligned with your campaigns.' },
 { title: 'Short-form video', short: 'Say more. In less time.', text: 'Turn your footage into punchy, platform-ready videos that earn attention and inspire action.', detail: 'Editing, hooks, captions and platform-specific formats for Reels, Shorts and social advertising.' }
];
export const pages: Record<string, { title: string; eyebrow: string; intro: string }> = {
 services: { title: 'Everything clicks together.', eyebrow: 'Our services', intro: 'Ads bring the attention. Creative earns the click. Your website turns it into an enquiry. We connect the whole journey.' },
 portfolio: { title: 'Built to get noticed.', eyebrow: 'Creative direction', intro: 'Live websites we have built for an NGO and a small business, and video editing and ads for a ministry’s YouTube channel.' },
 pricing: { title: 'A clear scope. A fair quote.', eyebrow: 'Pricing', intro: 'No one-size-fits-all package. Your quote depends on the channels, creative and website work your business actually needs.' },
 about: { title: 'Less complexity. More clarity.', eyebrow: 'About the agency', intro: 'A remote digital marketing agency for ministries, businesses and NGOs internationally. Built around a simple goal: helping busy owners bring in more customers online.' },
 contact: { title: 'Let’s talk about your next customer.', eyebrow: 'Free strategy call', intro: 'Tell us about your business and what you want to improve. Request a free strategy call below — a time will be agreed with you, not automatically reserved.' },
 'privacy-policy': { title: 'Privacy Policy', eyebrow: 'Your information', intro: 'How this website handles the information you choose to share.' },
 terms: { title: 'Terms of use', eyebrow: 'The details', intro: 'The basic terms for using this website and requesting information about our services.' }
};
