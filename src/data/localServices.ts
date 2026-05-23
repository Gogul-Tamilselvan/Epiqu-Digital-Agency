export interface LocalServiceMapping {
  serviceId: string;
  slug: string;
  localTitlePrefix: string;
}

export const localServices: LocalServiceMapping[] = [
  {
    serviceId: "web-development",
    slug: "best-web-development-services",
    localTitlePrefix: "Best Web Development Agency & Services in",
  },
  {
    serviceId: "custom-software",
    slug: "best-custom-software-services",
    localTitlePrefix: "Best Custom Software Agency & Services in",
  },
  {
    serviceId: "video-production-ugc",
    slug: "best-video-production-services",
    localTitlePrefix: "Best Video Production Agency & Services in",
  },
  {
    serviceId: "paid-advertising",
    slug: "best-digital-marketing-services",
    localTitlePrefix: "Best Digital Marketing Agency & Services in",
  },
  {
    serviceId: "content-writing",
    slug: "best-content-writing-services",
    localTitlePrefix: "Best Content Writing Agency & Services in",
  },
  {
    serviceId: "video-editing",
    slug: "best-video-editing-services",
    localTitlePrefix: "Best Video Editing Agency & Services in",
  },
  {
    serviceId: "resume-career-services",
    slug: "best-resume-writing-services",
    localTitlePrefix: "Best Resume Writing Agency & Services in",
  },
  {
    serviceId: "business-consultation",
    slug: "best-business-consultation-services",
    localTitlePrefix: "Best Business Consultation Agency & Services in",
  },
  {
    serviceId: "seo-services",
    slug: "best-seo-services",
    localTitlePrefix: "Best SEO Agency & Services in",
  }
];

export const getLocalServiceBySlug = (slug: string): LocalServiceMapping | undefined =>
  localServices.find((s) => s.slug === slug);
