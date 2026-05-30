import { ClientStory } from "@/types/story";

export const clientStories: ClientStory[] = [
  {
    id: "ecommerce-revenue-scaling",
    title: "How We Scaled an E-Commerce Brand's Revenue by 300% in 6 Months",
    excerpt: "Discover the strategies, paid ad campaigns, and CRO tweaks we used to triple revenue for a leading fashion e-commerce brand.",
    content: `
      <h2>The Challenge</h2>
      <p>The client was struggling to scale their ad campaigns without eating into their profit margins. Their Customer Acquisition Cost (CAC) was too high, and their website conversion rate was sitting at a mere 1.2%.</p>
      
      <h2>Our Approach</h2>
      <p>We started by auditing their entire funnel. We implemented a robust tracking setup, revamped their Meta Ads strategy, and optimized their landing pages for mobile conversions.</p>
      
      <h2>The Results</h2>
      <p>Within 6 months, we saw a <strong>300% increase in revenue</strong>, a <strong>45% decrease in CAC</strong>, and the website conversion rate improved to 3.8%.</p>
    `,
    clientName: "Aura Fashion",
    industry: "E-Commerce",
    coverImage: "/works/project1.png",
    resultImages: [
      "/works/project1.png",
      "/works/project2.png"
    ],
    views: 12500,
    likes: 340,
    published: true,
    createdAt: new Date("2025-01-15T10:00:00Z"),
    updatedAt: new Date("2025-01-15T10:00:00Z")
  },
  {
    id: "local-seo-dental-clinic",
    title: "Dominating Local Search: How a Dental Clinic Tripled Patient Bookings",
    excerpt: "A deep dive into the local SEO and Google Business Profile optimization strategies that helped a local clinic outrank established competitors.",
    content: `
      <h2>The Challenge</h2>
      <p>A newly opened dental clinic was struggling to get visibility in local searches. Competitors who had been around for decades dominated the top spots.</p>
      
      <h2>Our Approach</h2>
      <p>We completely overhauled their Google Business Profile, implemented local schema markup on their website, and built hyper-local citations. We also started a review generation campaign.</p>
      
      <h2>The Results</h2>
      <p>In just 3 months, they secured the #1 spot in the Local Pack for "dentist near me" and saw a <strong>210% increase in monthly patient inquiries</strong>.</p>
    `,
    clientName: "SmileCare Dental",
    industry: "Healthcare",
    coverImage: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
    resultImages: [],
    views: 8500,
    likes: 190,
    published: true,
    createdAt: new Date("2025-02-10T10:00:00Z"),
    updatedAt: new Date("2025-02-10T10:00:00Z")
  },
  {
    id: "saas-lead-gen-linkedin",
    title: "B2B SaaS Growth: Generating 500+ High-Quality Leads via LinkedIn",
    excerpt: "How we leveraged targeted LinkedIn Ads and gated content to build a predictable lead generation pipeline for a B2B SaaS startup.",
    content: `
      <h2>The Challenge</h2>
      <p>The client had a great SaaS product but relied entirely on cold outreach. They needed a scalable, predictable inbound pipeline.</p>
      
      <h2>Our Approach</h2>
      <p>We created a comprehensive industry report to use as a lead magnet. We then launched highly targeted LinkedIn Ads aimed at CTOs and IT Directors, utilizing lead gen forms for frictionless conversion.</p>
      
      <h2>The Results</h2>
      <p>The campaign generated over <strong>500 qualified leads</strong> in the first quarter at a CPL (Cost Per Lead) 35% lower than the industry average, resulting in a 4x ROI.</p>
    `,
    clientName: "CloudTech Solutions",
    industry: "B2B SaaS",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    resultImages: [],
    views: 10200,
    likes: 275,
    published: true,
    createdAt: new Date("2025-03-05T10:00:00Z"),
    updatedAt: new Date("2025-03-05T10:00:00Z")
  }
];
