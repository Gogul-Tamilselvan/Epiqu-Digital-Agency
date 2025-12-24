import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    title: "Digital Marketing",
    description: "Strategic campaigns that drive growth and engagement across all digital channels."
  },
  { 
    image: influencerMarketingPhoto, 
    title: "Influencer Marketing",
    description: "Connect with the right influencers to amplify your brand message."
  },
  { 
    image: brandingPhoto, 
    title: "Branding",
    description: "Build a memorable brand identity that resonates with your audience."
  },
  { 
    image: logoDesignPhoto, 
    title: "Logo Design",
    description: "Distinctive logos that capture your brand essence."
  },
  { 
    image: webDevelopmentPhoto, 
    title: "Web Development",
    description: "Modern, responsive websites that convert visitors into customers."
  },
  { 
    image: ugcCreationPhoto, 
    title: "UGC Creation",
    description: "Authentic user-generated content that builds trust and credibility."
  },
  { 
    image: videoEditingPhoto, 
    title: "Video Editing",
    description: "Professional video editing that tells your story effectively."
  },
  { 
    image: videoProductionPhoto, 
    title: "Video Production",
    description: "End-to-end video production for impactful visual content."
  },
  { 
    image: socialMediaPhoto, 
    title: "Social Media",
    description: "Strategic social media management to grow your online presence."
  },
  { 
    image: paidAdvertisingPhoto, 
    title: "Paid Advertising",
    description: "Data-driven ad campaigns that maximize your ROI."
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/5]"
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Arrow button */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        <ArrowUpRight className="w-5 h-5 text-white" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>Projects | EpiqU Digital Solutions</title>
        <meta
          name="description"
          content="Explore our range of digital services including digital marketing, branding, web development, video production, and more."
        />
      </Helmet>

      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground tracking-tight mb-4">
                Our Projects
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive digital solutions tailored to elevate your brand and drive results.
              </p>
            </motion.div>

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
