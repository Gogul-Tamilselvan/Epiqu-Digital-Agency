import { ArrowUpRight, Briefcase } from "lucide-react";
import { useRef, useState, useEffect } from "react";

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

interface ServiceCardProps {
  image: string;
  title: string;
}

const ServiceCard = ({ image, title }: ServiceCardProps) => {
  return (
    <div className="group relative flex-shrink-0 w-[220px] md:w-[260px] h-[320px] md:h-[380px] rounded-2xl overflow-hidden cursor-pointer">
      {/* Image */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Arrow button */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        <ArrowUpRight className="w-5 h-5 text-white" />
      </div>

      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="text-lg md:text-xl font-display font-medium text-white">
          {title}
        </h3>
      </div>
    </div>
  );
};

const services = [
  { image: digitalMarketingPhoto, title: "Digital Marketing" },
  { image: influencerMarketingPhoto, title: "Influencer Marketing" },
  { image: brandingPhoto, title: "Branding" },
  { image: logoDesignPhoto, title: "Logo Design" },
  { image: webDevelopmentPhoto, title: "Web Development" },
  { image: ugcCreationPhoto, title: "UGC Creation" },
  { image: videoEditingPhoto, title: "Video Editing" },
  { image: videoProductionPhoto, title: "Video Production" },
  { image: socialMediaPhoto, title: "Social Media" },
  { image: paidAdvertisingPhoto, title: "Paid Advertising" },
];

const Services = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Duplicate services for seamless loop
  const duplicatedServices = [...services, ...services, ...services];

  // Auto scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused || isDragging) return;

    let animationId: number;
    let scrollPos = scrollContainer.scrollLeft;
    const speed = 0.5;

    const animate = () => {
      if (!scrollContainer || isPaused || isDragging) return;
      
      scrollPos += speed;
      
      // Reset to beginning when reaching the middle (seamless loop)
      const singleSetWidth = scrollContainer.scrollWidth / 3;
      if (scrollPos >= singleSetWidth * 2) {
        scrollPos = singleSetWidth;
      }
      
      scrollContainer.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(animate);
    };

    // Start from middle set for seamless looping
    scrollContainer.scrollLeft = scrollContainer.scrollWidth / 3;
    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused, isDragging]);

  // Mouse/touch drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollRef.current) return;
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Our services</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-medium text-foreground leading-[1.1] tracking-tight mb-6">
            What we can do<br />for you
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            From strategy to execution, we provide comprehensive digital solutions tailored to your needs.
          </p>
        </div>

        {/* Services Cards - Manual + Auto Scrolling */}
        <div className="relative overflow-hidden">
          {/* Gradient masks for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          <div
            ref={scrollRef}
            className={`flex gap-4 overflow-x-auto scrollbar-hide ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setIsDragging(false);
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => setIsDragging(false)}
          >
            {duplicatedServices.map((service, index) => (
              <ServiceCard
                key={`${service.title}-${index}`}
                image={service.image}
                title={service.title}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
