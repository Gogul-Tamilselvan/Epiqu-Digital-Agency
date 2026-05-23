export interface LocalServiceMapping {
  serviceId: string;
  slug: string;
  localTitlePrefix: string;
}

export const localServices: LocalServiceMapping[] = [
  // Agency Variations
  {
    serviceId: "web-development",
    slug: "best-web-development-agency",
    localTitlePrefix: "Best Web Development Agency in",
  },
  {
    serviceId: "custom-software",
    slug: "best-custom-software-agency",
    localTitlePrefix: "Best Custom Software Agency in",
  },
  {
    serviceId: "video-production-ugc",
    slug: "best-video-production-agency",
    localTitlePrefix: "Best Video Production Agency in",
  },
  {
    serviceId: "paid-advertising",
    slug: "best-digital-marketing-agency",
    localTitlePrefix: "Best Digital Marketing Agency in",
  },
  {
    serviceId: "content-writing",
    slug: "best-content-writing-agency",
    localTitlePrefix: "Best Content Writing Agency in",
  },
  {
    serviceId: "video-editing",
    slug: "best-video-editing-agency",
    localTitlePrefix: "Best Video Editing Agency in",
  },
  {
    serviceId: "resume-career-services",
    slug: "best-resume-writing-agency",
    localTitlePrefix: "Best Resume Writing Agency in",
  },
  {
    serviceId: "business-consultation",
    slug: "best-business-consultation-agency",
    localTitlePrefix: "Best Business Consultation Agency in",
  },
  {
    serviceId: "seo-services",
    slug: "best-seo-agency",
    localTitlePrefix: "Best SEO Agency in",
  },
  
  // Services Variations
  {
    serviceId: "web-development",
    slug: "best-web-development-services",
    localTitlePrefix: "Best Web Development Services in",
  },
  {
    serviceId: "custom-software",
    slug: "best-custom-software-services",
    localTitlePrefix: "Best Custom Software Services in",
  },
  {
    serviceId: "video-production-ugc",
    slug: "best-video-production-services",
    localTitlePrefix: "Best Video Production Services in",
  },
  {
    serviceId: "paid-advertising",
    slug: "best-digital-marketing-services",
    localTitlePrefix: "Best Digital Marketing Services in",
  },
  {
    serviceId: "content-writing",
    slug: "best-content-writing-services",
    localTitlePrefix: "Best Content Writing Services in",
  },
  {
    serviceId: "video-editing",
    slug: "best-video-editing-services",
    localTitlePrefix: "Best Video Editing Services in",
  },
  {
    serviceId: "resume-career-services",
    slug: "best-resume-writing-services",
    localTitlePrefix: "Best Resume Writing Services in",
  },
  {
    serviceId: "business-consultation",
    slug: "best-business-consultation-services",
    localTitlePrefix: "Best Business Consultation Services in",
  },
  {
    serviceId: "seo-services",
    slug: "best-seo-services",
    localTitlePrefix: "Best SEO Services in",
  }
];

export const getLocalServiceBySlug = (slug: string): LocalServiceMapping | undefined =>
  localServices.find((s) => s.slug === slug);
