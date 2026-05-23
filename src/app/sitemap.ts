import { MetadataRoute } from 'next';
import { hardcodedBlogs } from '@/data/blogs';
import { clientStories } from '@/data/stories';
import { locations } from '@/data/locations';
import { localServices } from '@/data/localServices';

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
    .filter(story => story.isPublished)
    .map((story) => ({
      url: `${baseUrl}/our-clients/${story.id}`,
      lastModified: new Date(story.createdAt || new Date()),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const locationRoutes = locations.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const localServiceRoutes: MetadataRoute.Sitemap = [];
  locations.forEach((loc) => {
    localServices.forEach((serv) => {
      localServiceRoutes.push({
        url: `${baseUrl}/locations/${loc.slug}/${serv.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      });
    });
  });

  return [...routes, ...blogRoutes, ...storyRoutes, ...locationRoutes, ...localServiceRoutes];
}
