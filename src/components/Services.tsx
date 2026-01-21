import { ArrowUpRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";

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

const services = [
  { 
    image: digitalMarketingPhoto, 
    title: "Digital Marketing",
    description: "Strategic digital campaigns that drive growth, engagement, and measurable results for your brand."
  },
  { 
    image: influencerMarketingPhoto, 
    title: "Influencer Marketing",
    description: "Connect with the right influencers to amplify your message and reach your target audience authentically."
  },
  { 
    image: brandingPhoto, 
    title: "Branding",
    description: "Build a powerful brand identity that resonates with your audience and sets you apart from competitors."
  },
  { 
    image: logoDesignPhoto, 
    title: "Logo Design",
    description: "Create memorable logos that capture your brand essence and leave a lasting impression."
  },
  { 
    image: webDevelopmentPhoto, 
    title: "Web Development",
    description: "Custom websites and applications built with modern technologies for optimal performance."
  },
  { 
    image: ugcCreationPhoto, 
    title: "UGC Creation",
    description: "Authentic user-generated content that builds trust and drives organic engagement."
  },
  { 
    image: videoEditingPhoto, 
    title: "Video Editing",
    description: "Professional video editing that transforms raw footage into compelling visual stories."
  },
  { 
    image: videoProductionPhoto, 
    title: "Video Production",
    description: "End-to-end video production services from concept to final delivery."
  },
  { 
    image: socialMediaPhoto, 
    title: "Social Media",
    description: "Strategic social media management to grow your presence and engage your community."
  },
  { 
    image: paidAdvertisingPhoto, 
    title: "Paid Advertising",
    description: "Data-driven ad campaigns across platforms to maximize your ROI and reach."
  },
];

interface ServiceRowProps {
  index: number;
  title: string;
  description: string;
  image: string;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  scrollProgress: number;
}

const ServiceRow = ({ index, title, description, image, isActive, onHover, onLeave, scrollProgress }: ServiceRowProps) => {
  const number = String(index + 1).padStart(2, '0');
  const rowRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Parallax offset - reduced horizontal + added vertical movement
  const horizontalOffset = (index % 2 === 0 ? 1 : -1) * scrollProgress * (10 + index * 1.5);
  const verticalOffset = scrollProgress * (5 + index * 2) * -1;
  
  return (
    <div 
      ref={rowRef}
      className={`group relative border-b border-border/50 transition-all duration-500 cursor-pointer ${
        isActive ? 'bg-foreground text-background' : 'bg-transparent hover:bg-foreground/5'
      } ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ 
        transform: `translateX(${horizontalOffset}px) translateY(${isVisible ? verticalOffset : 32}px)`,
        transitionProperty: 'opacity, transform, background-color, color',
        transitionDuration: '0.6s',
        transitionDelay: isVisible ? `${index * 0.05}s` : '0s',
        transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center py-6 md:py-8 gap-4 md:gap-8">
          {/* Number */}
          <span className={`text-sm font-medium w-8 ${isActive ? 'text-background/60' : 'text-muted-foreground'}`}>
            {number}
          </span>
          
          {/* Title */}
          <h3 className={`text-xl md:text-2xl lg:text-3xl font-display font-medium uppercase tracking-wide min-w-[200px] md:min-w-[280px] ${
            isActive ? 'text-background' : 'text-foreground'
          }`}>
            {title}
          </h3>
          
          {/* Description */}
          <p className={`hidden md:block flex-1 text-sm md:text-base max-w-md ${
            isActive ? 'text-background/80' : 'text-muted-foreground'
          }`}>
            {description}
          </p>
          
          {/* Image (shows on active) */}
          <div className={`hidden lg:block relative w-32 h-20 overflow-hidden rounded-lg transition-all duration-500 ${
            isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
          }`}>
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover transform rotate-3 scale-110"
            />
          </div>
          
          {/* Arrow Button */}
          <div className={`ml-auto w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
            isActive 
              ? 'border-background/30 bg-background text-foreground' 
              : 'border-border group-hover:border-foreground group-hover:bg-foreground group-hover:text-background'
          }`}>
            <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;
      
      // Calculate progress: 0 when section enters viewport, 1 when it leaves
      const start = windowHeight;
      const end = -sectionHeight;
      const current = rect.top;
      
      const progress = Math.max(0, Math.min(1, (start - current) / (start - end)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative py-24 md:py-32 overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground leading-tight tracking-tight"
            style={{
              transform: `translateY(${scrollProgress * -30}px)`,
              opacity: 1 - scrollProgress * 0.3
            }}
          >
            OUR AGENCY PROVIDES THESE
            <br />
            <span className="italic font-normal">SERVICES</span>
          </h2>
        </div>
      </div>

      {/* Services List */}
      <div className="border-t border-border/50">
        {services.map((service, index) => (
          <ServiceRow
            key={service.title}
            index={index}
            title={service.title}
            description={service.description}
            image={service.image}
            isActive={activeIndex === index}
            onHover={() => setActiveIndex(index)}
            onLeave={() => setActiveIndex(null)}
            scrollProgress={scrollProgress}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
