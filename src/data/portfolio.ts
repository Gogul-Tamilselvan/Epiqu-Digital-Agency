export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  gradient: string;
  accent: string;
  tags: string[];
  url?: string;
  year: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "runwayholidays",
    title: "Runwayholidays",
    category: "Travel & Tourism",
    description:
      "A premium travel booking platform with immersive destination showcases, seamless booking flows, and a modern UI that drives conversions.",
    image: "/works/PROJECT 1.jpg",
    gradient: "from-[#0041c1] via-[#0033a0] to-[#001a5e]",
    accent: "#4d8bff",
    tags: ["Web Development", "UI/UX", "Booking System"],
    url: "#",
    year: "2025",
  },
  {
    id: "aura-cinematic",
    title: "Aura Cinematic",
    category: "Photography Studio",
    description:
      "A visually stunning portfolio site for a photography studio — featuring cinematic galleries, smooth animations, and a dark luxury aesthetic.",
    image: "/works/project1.png",
    gradient: "from-[#0a0a1a] via-[#10103a] to-[#1a1a4a]",
    accent: "#7c6fff",
    tags: ["Web Development", "Branding", "Photography"],
    url: "#",
    year: "2025",
  },
  {
    id: "akash-packaging",
    title: "Akash Packaging",
    category: "E-Commerce",
    description:
      "A full-featured e-commerce store for a packaging company — product catalog, bulk ordering, and a streamlined checkout experience.",
    gradient: "from-[#001433] via-[#002a66] to-[#003d99]",
    accent: "#3399ff",
    tags: ["E-Commerce", "Web Development", "Custom Solutions"],
    url: "#",
    year: "2024",
  },
  {
    id: "instantudyam",
    title: "InstantUdyam",
    category: "Business Registration Platform",
    description:
      "A SaaS platform simplifying Udyam registration for small businesses — multi-step forms, document uploads, and real-time status tracking.",
    image: "/works/project2.png",
    gradient: "from-[#1a0800] via-[#2d1000] to-[#3d1a00]",
    accent: "#f97316",
    tags: ["SaaS", "Web App", "Custom Software"],
    url: "#",
    year: "2024",
  },
  {
    id: "apex-realty",
    title: "Apex Realty",
    category: "Real Estate",
    description:
      "A property listing platform with advanced search filters, virtual tour integration, and lead capture forms optimised for conversions.",
    gradient: "from-[#000d26] via-[#001a4d] to-[#002673]",
    accent: "#4da6ff",
    tags: ["Web Development", "Lead Generation", "Real Estate"],
    url: "#",
    year: "2024",
  },
  {
    id: "velostore",
    title: "VeloStore",
    category: "Fashion & Lifestyle",
    description:
      "A sleek fashion e-commerce store with lookbook-style product pages, size guides, and a frictionless mobile shopping experience.",
    gradient: "from-[#0c0c24] via-[#18183d] to-[#222260]",
    accent: "#9b8fff",
    tags: ["E-Commerce", "Fashion", "Mobile-First"],
    url: "#",
    year: "2024",
  },
  {
    id: "medcore-health",
    title: "MedCore Health",
    category: "Healthcare",
    description:
      "A healthcare platform with appointment scheduling, patient portals, and HIPAA-compliant data handling for a modern clinic network.",
    gradient: "from-[#001233] via-[#00204d] to-[#002e66]",
    accent: "#33aaff",
    tags: ["Healthcare", "Web App", "Custom Software"],
    url: "#",
    year: "2023",
  },
  {
    id: "fintrack-pro",
    title: "FinTrack Pro",
    category: "Finance & Analytics",
    description:
      "A financial analytics dashboard with real-time data visualisation, portfolio tracking, and automated reporting for investment firms.",
    gradient: "from-[#020214] via-[#06062e] to-[#0c0c45]",
    accent: "#5577ff",
    tags: ["Finance", "Dashboard", "Data Visualisation"],
    url: "#",
    year: "2023",
  },
];
