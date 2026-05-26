import { MetadataRoute } from 'next';
import { hardcodedBlogs } from '@/data/blogs';
import { clientStories } from '@/data/stories';
import { services } from '@/data/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://epiqu.in";

  const routes = [
    { path: '', priority: 1, freq: 'weekly' as const },
    { path: '/portfolio', priority: 0.8, freq: 'weekly' as const },
    { path: '/services', priority: 0.9, freq: 'weekly' as const },
    { path: '/our-clients', priority: 0.8, freq: 'weekly' as const },
    { path: '/blog', priority: 0.8, freq: 'weekly' as const },
    { path: '/contact', priority: 0.7, freq: 'monthly' as const },
    { path: '/best-digital-marketing-agency-pattukkottai', priority: 0.8, freq: 'monthly' as const },
    { path: '/web-development-pattukkottai', priority: 0.8, freq: 'monthly' as const },
    { path: '/custom-software-pattukkottai', priority: 0.8, freq: 'monthly' as const },
    { path: '/seo-services-pattukkottai', priority: 0.8, freq: 'monthly' as const },
    { path: '/ecommerce-website-pattukkottai', priority: 0.8, freq: 'monthly' as const },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.freq,
    priority: route.priority,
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
