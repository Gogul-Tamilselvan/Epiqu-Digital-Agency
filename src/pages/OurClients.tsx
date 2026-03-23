import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Eye, Heart, Clock, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStories } from "@/hooks/useStories";
import { Skeleton } from "@/components/ui/skeleton";

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num?.toString() || "0";
};

const StoryCard = ({ story, index }: { story: any; index: number }) => {
  const readTime = Math.max(1, Math.ceil((story.content?.length || 0) / 1000));
  
  return (
    <Link
      to={`/our-clients/${story.id}`}
      className="group block animate-fade-in h-full"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <article className="relative h-full flex flex-col bg-[#111]/80 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-[#9CF08B]/30 transition-all duration-500 shadow-[0_15px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(156,240,139,0.1)] hover:-translate-y-2 group/article">
        {/* Cover Image with Gradient Overlay */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={story.coverImage || "/placeholder.svg"}
            alt={story.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          {/* Industry Tag */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md text-white rounded-full text-xs font-semibold uppercase tracking-wider border border-white/10">
              {story.industry}
            </span>
          </div>

          {/* Arrow Icon */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-white/10 shadow-lg group-hover/article:bg-[#9CF08B] group-hover/article:border-[#9CF08B]">
            <ArrowUpRight className="w-5 h-5 text-white group-hover/article:text-[#050A06]" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 flex flex-col flex-1">
          {/* Stats Row */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              {formatNumber(story.views || 0)}
            </span>
            <span className="flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5" />
              {formatNumber(story.likes || 0)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {readTime} min read
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-3 line-clamp-2 group-hover:text-[#9CF08B] transition-colors duration-300">
            {story.title}
          </h3>

          {/* Excerpt */}
          <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2 mb-6 font-medium">
            {story.excerpt}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-5 mt-auto border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#9CF08B]/20 border border-[#9CF08B]/30 flex items-center justify-center text-sm font-bold text-[#9CF08B]">
                {story.clientName?.charAt(0) || "C"}
              </div>
              <span className="text-sm font-bold text-white tracking-wide">{story.clientName}</span>
            </div>
            <span className="text-xs font-medium text-zinc-500">
              {story.createdAt?.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

const StorySkeleton = () => (
  <div className="bg-[#111]/80 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col h-[400px]">
    <Skeleton className="aspect-[4/3]" />
    <div className="p-5">
      <div className="flex gap-4 mb-3">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-6 w-full mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <div className="flex items-center justify-between pt-4 border-t border-border/30">
        <div className="flex items-center gap-2">
          <Skeleton className="w-8 h-8 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  </div>
);

const OurClients = () => {
  const { stories, loading, error } = useStories(true);

  return (
    <>
      <Helmet>
        <title>Our Clients | EpiqU Digital Solutions</title>
        <meta
          name="description"
          content="Discover the success stories of our clients. Read how we helped businesses grow through digital marketing, branding, and development."
        />
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />
        <main className="pt-40 pb-24 relative z-10">
          <div className="container mx-auto px-6 max-w-7xl">
            {/* Header */}
            <div className="text-center mb-20 animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-[#9CF08B]/10 border border-[#9CF08B]/30 text-[#9CF08B] rounded-full text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(156,240,139,0.1)]">
                Success Stories
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight mb-6">
                Our Client Stories
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
                Real transformations, real results. Discover how we've helped businesses achieve their digital goals and scale exponentially.
              </p>
            </div>

            {/* Stories Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <StorySkeleton key={i} />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">{error}</p>
              </div>
            ) : stories.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No stories published yet. Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stories.map((story, index) => (
                  <StoryCard key={story.id} story={story} index={index} />
                ))}
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default OurClients;
