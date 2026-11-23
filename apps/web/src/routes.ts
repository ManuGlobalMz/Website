import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route(':page', 'routes/page.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/contact', 'routes/api.contact.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
