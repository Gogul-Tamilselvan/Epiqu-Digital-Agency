import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStories } from "@/hooks/useStories";
import { Skeleton } from "@/components/ui/skeleton";

const StoryCard = ({ story, index }: { story: any; index: number }) => {
  return (
    <Link
      to={`/our-clients/${story.id}`}
      className="group block animate-fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <article className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        {/* Cover Image */}
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={story.coverImage || "/placeholder.svg"}
            alt={story.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
              {story.industry}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {story.createdAt?.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          <h3 className="text-xl font-display font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
            {story.title}
          </h3>

          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {story.excerpt}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{story.clientName}</span>
            <span className="flex items-center gap-1 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Read Story <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

const StorySkeleton = () => (
  <div className="bg-card rounded-2xl overflow-hidden border border-border/50">
    <Skeleton className="aspect-[16/9]" />
    <div className="p-6">
      <div className="flex gap-2 mb-3">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-24" />
      </div>
      <Skeleton className="h-7 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-2/3 mb-4" />
      <Skeleton className="h-4 w-1/3" />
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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground tracking-tight mb-4">
                Client Success Stories
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Real stories from real clients. Discover how we've helped businesses transform their digital presence.
              </p>
            </div>

            {/* Stories Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <StorySkeleton key={i} />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground">{error}</p>
              </div>
            ) : stories.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No stories published yet. Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
