import { MetadataRoute } from 'next';
import { hardcodedBlogs } from '@/data/blogs';
import { clientStories } from '@/data/stories';
import { services } from '@/data/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://epiqu.in";

  const routes = [
    '',
    '/portfolio',
    '/services',
    '/our-clients',
    '/blog',
    '/contact',
    '/store',
    '/checkout',
    '/best-digital-marketing-agency-pattukkottai',
    '/web-development-pattukkottai',
    '/custom-software-pattukkottai',
    '/seo-services-pattukkottai',
    '/ecommerce-website-pattukkottai',
    '/privacy-policy',
    '/refund-policy',
    '/terms-conditions'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const blogRoutes = hardcodedBlogs
    .filter(blog => blog.published)
    .map((blog) => ({
      url: `${baseUrl}/blog/${blog.id}`,
      lastModified: new Date(blog.createdAt || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const storyRoutes = clientStories
    .filter(story => story.published)
    .map((story) => ({
      url: `${baseUrl}/our-clients/${story.id}`,
      lastModified: new Date(story.createdAt || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const mainServiceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...routes, ...mainServiceRoutes, ...blogRoutes, ...storyRoutes];
}
