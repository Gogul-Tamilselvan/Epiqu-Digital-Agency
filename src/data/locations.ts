export interface LocationData {
  slug: string;
  cityName: string;
  state: string;
  country: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroHeading: string;
  heroSubheading: string;
  localContent: string;
  faqs: { question: string; answer: string }[];
}

export const locations: LocationData[] = [
  {
    slug: "pattukottai",
    cityName: "Pattukottai",
    state: "Tamil Nadu",
    country: "India",
    metaTitle: "Best Digital Marketing Agency in Pattukottai | Web Design & SEO",
    metaDescription: "Grow your Pattukottai-based business with EpiqU. We offer premium web design, SEO, and paid advertising services tailored for businesses in Pattukottai, Tamil Nadu.",
    keywords: [
      "Digital Marketing Agency Pattukottai",
      "Web Design Pattukottai",
      "SEO Services Pattukottai",
      "Social Media Marketing Pattukottai",
      "Best IT Company in Pattukottai",
      "Website Developers in Pattukottai"
    ],
    heroHeading: "Scale Your Business in Pattukottai",
    heroSubheading: "We help businesses in Pattukottai dominate their local market with high-converting websites, powerful SEO, and targeted digital marketing campaigns.",
    localContent: "Pattukottai is a rapidly growing commercial hub in Tamil Nadu, and local businesses need a strong digital presence to stand out. At EpiqU, we specialize in helping businesses in and around Pattukottai transition into the digital age. Whether you are a local retail store looking to launch an e-commerce platform, or a service provider aiming to capture more leads through local SEO, our data-driven strategies are designed to deliver measurable ROI.",
    faqs: [
      {
        question: "Do you work with small businesses in Pattukottai?",
        answer: "Yes! We partner with businesses of all sizes in Pattukottai, from local retail shops to large enterprises, providing tailored digital marketing and web development solutions."
      },
      {
        question: "How can local SEO help my business in Pattukottai?",
        answer: "Local SEO ensures that when people in Pattukottai search for your services on Google, your business appears at the top of the search results and in the Google Maps Local Pack, driving high-intent foot traffic and calls."
      },
      {
        question: "Can we meet in person to discuss my project?",
        answer: "Absolutely. While we operate globally, we love working with local clients in Pattukottai and can arrange consultations to understand your specific market needs."
      }
    ]
  }
];

export const getLocationBySlug = (slug: string): LocationData | undefined =>
  locations.find((l) => l.slug === slug);
