import { Helmet } from "react-helmet-async";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

// Import photos
import digitalMarketingPhoto from "@/assets/services/digital-marketing-photo.jpg";
import influencerMarketingPhoto from "@/assets/services/influencer-marketing-photo.jpg";
import brandingPhoto from "@/assets/services/branding-photo.jpg";
import logoDesignPhoto from "@/assets/services/logo-design-photo.jpg";
import webDevelopmentPhoto from "@/assets/services/web-development-photo.jpg";
import ugcCreationPhoto from "@/assets/services/ugc-creation-photo.jpg";
import videoEditingPhoto from "@/assets/services/video-editing-photo.jpg";
import videoProductionPhoto from "@/assets/services/video-production-photo.jpg";
import socialMediaPhoto from "@/assets/services/social-media-photo.jpg";
import paidAdvertisingPhoto from "@/assets/services/paid-advertising-photo.jpg";

const projects = [
  { 
    image: digitalMarketingPhoto, 
    title: "E-Commerce Growth Campaign",
    client: "Fashion Retail Brand"
  },
  { 
    image: influencerMarketingPhoto, 
    title: "Influencer Collaboration",
    client: "Beauty Startup"
  },
  { 
    image: brandingPhoto, 
    title: "Complete Brand Refresh",
    client: "Tech Company"
  },
  { 
    image: logoDesignPhoto, 
    title: "Logo & Identity Design",
    client: "Restaurant Chain"
  },
  { 
    image: webDevelopmentPhoto, 
    title: "E-Commerce Website",
    client: "Lifestyle Brand"
  },
  { 
    image: ugcCreationPhoto, 
    title: "UGC Content Series",
    client: "Fitness App"
  },
  { 
    image: videoEditingPhoto, 
    title: "Product Launch Video",
    client: "Electronics Brand"
  },
  { 
    image: videoProductionPhoto, 
    title: "Brand Documentary",
    client: "Non-Profit Organization"
  },
  { 
    image: socialMediaPhoto, 
    title: "Social Media Revamp",
    client: "Food & Beverage"
  },
  { 
    image: paidAdvertisingPhoto, 
    title: "Performance Ad Campaign",
    client: "SaaS Startup"
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/5] animate-fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 will-change-transform"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Arrow button */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        <ArrowUpRight className="w-5 h-5 text-white" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="text-sm text-white/60 mb-1">{project.client}</p>
        <h3 className="text-xl md:text-2xl font-display font-medium text-white">
          {project.title}
        </h3>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>Projects | EpiqU Digital Solutions</title>
        <meta
          name="description"
          content="Explore our portfolio of successful digital projects including branding, web development, marketing campaigns, and more."
        />
      </Helmet>

      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="text-center mb-16 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground tracking-tight mb-4">
                Our Projects
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                A showcase of our work across various industries and digital channels.
              </p>
              <Link to="/#contact">
                <Button size="lg" className="rounded-full px-8">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Projects;
