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
    isPublished: true,
    createdAt: new Date("2025-01-15T10:00:00Z"),
    updatedAt: new Date("2025-01-15T10:00:00Z")
  }
];
