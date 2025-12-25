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
      className="group block animate-fade-in"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <article className="relative h-full bg-secondary/30 backdrop-blur-sm rounded-3xl overflow-hidden border border-border/30 hover:border-foreground/20 transition-all duration-500 hover:bg-secondary/50">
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
            <span className="px-3 py-1.5 bg-background/80 backdrop-blur-md text-foreground rounded-full text-xs font-medium border border-border/50">
              {story.industry}
            </span>
          </div>

          {/* Arrow Icon */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-border/50">
            <ArrowUpRight className="w-5 h-5 text-foreground" />
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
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
          <h3 className="text-lg font-display font-medium text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {story.title}
          </h3>

          {/* Excerpt */}
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {story.excerpt}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center text-xs font-medium text-foreground">
                {story.clientName?.charAt(0) || "C"}
              </div>
              <span className="text-sm text-foreground/80">{story.clientName}</span>
            </div>
            <span className="text-xs text-muted-foreground">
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
  <div className="bg-secondary/30 rounded-3xl overflow-hidden border border-border/30">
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

      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="text-center mb-16 animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-secondary/50 text-muted-foreground rounded-full text-sm font-medium mb-6 border border-border/50">
                Success Stories
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground tracking-tight mb-4">
                Our Client Stories
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Real transformations, real results. Discover how we've helped businesses achieve their digital goals.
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
