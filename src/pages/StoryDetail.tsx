import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Eye, Heart, Clock, Share2, Bookmark, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ClientStory } from "@/types/story";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num?.toString() || "0";
};

const StoryDetail = () => {
  const { id } = useParams();
  const [story, setStory] = useState<ClientStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const fetchStory = async () => {
      if (!id) return;

      try {
        const docRef = doc(db, "stories", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          const storyData = {
            id: docSnap.id,
            ...data,
            createdAt: data.createdAt?.toDate() || new Date(),
            updatedAt: data.updatedAt?.toDate() || new Date(),
            views: data.views || 0,
            likes: data.likes || 0,
          } as ClientStory;
          
          setStory(storyData);
          setLikeCount(storyData.likes);
          setLoading(false);
          
          // Increment view count separately (don't fail the whole page if this fails)
          try {
            await updateDoc(docRef, {
              views: increment(1)
            });
          } catch (viewErr) {
            console.warn("Could not update view count:", viewErr);
          }
        } else {
          setError("Story not found");
          setLoading(false);
        }
      } catch (err) {
        console.error("Error fetching story:", err);
        setError("Failed to load story");
        setLoading(false);
      }
    };

    fetchStory();
    
    // Check if already liked
    const likedStories = JSON.parse(localStorage.getItem("likedStories") || "[]");
    setLiked(likedStories.includes(id));
  }, [id]);

  const handleLike = async () => {
    if (!id || !story) return;
    
    const likedStories = JSON.parse(localStorage.getItem("likedStories") || "[]");
    
    try {
      const docRef = doc(db, "stories", id);
      
      if (liked) {
        // Unlike
        await updateDoc(docRef, { likes: increment(-1) });
        setLikeCount(prev => Math.max(0, prev - 1));
        setLiked(false);
        localStorage.setItem("likedStories", JSON.stringify(likedStories.filter((s: string) => s !== id)));
      } else {
        // Like
        await updateDoc(docRef, { likes: increment(1) });
        setLikeCount(prev => prev + 1);
        setLiked(true);
        localStorage.setItem("likedStories", JSON.stringify([...likedStories, id]));
      }
    } catch (err) {
      console.error("Error updating likes:", err);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: story?.title,
        text: story?.excerpt,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied to clipboard!" });
    }
  };

  const readTime = story ? Math.max(1, Math.ceil((story.content?.length || 0) / 1000)) : 0;

  if (loading) {
    return (
      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6 max-w-4xl">
            <Skeleton className="h-8 w-32 mb-8" />
            <Skeleton className="aspect-[21/9] rounded-3xl mb-8" />
            <div className="flex gap-4 mb-6">
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-10 w-24" />
            </div>
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-6">
              <Eye className="w-10 h-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-display text-foreground mb-4">
              {error || "Story not found"}
            </h1>
            <Link
              to="/our-clients"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all stories
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{story.title} | EpiqU Digital Solutions</title>
        <meta name="description" content={story.excerpt} />
      </Helmet>

      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <article className="container mx-auto px-6 max-w-4xl">
            {/* Back Link */}
            <Link
              to="/our-clients"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> 
              Back to stories
            </Link>

            {/* Cover Image */}
            <div className="relative aspect-[21/9] rounded-3xl overflow-hidden mb-8">
              <img
                src={story.coverImage || "/placeholder.svg"}
                alt={story.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              
              {/* Industry Badge */}
              <div className="absolute top-6 left-6">
                <span className="px-4 py-2 bg-background/80 backdrop-blur-md text-foreground rounded-full text-sm font-medium border border-border/50">
                  {story.industry}
                </span>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full text-sm">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground font-medium">{formatNumber((story.views || 0) + 1)}</span>
                <span className="text-muted-foreground">views</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full text-sm">
                <Heart className={`w-4 h-4 ${liked ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                <span className="text-foreground font-medium">{formatNumber(likeCount)}</span>
                <span className="text-muted-foreground">likes</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground font-medium">{readTime}</span>
                <span className="text-muted-foreground">min read</span>
              </div>
            </div>

            {/* Header */}
            <header className="mb-10">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-foreground tracking-tight mb-6 leading-tight">
                {story.title}
              </h1>
              
              {/* Author & Date */}
              <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center text-lg font-medium text-foreground">
                    {story.clientName?.charAt(0) || "C"}
                  </div>
                  <div>
                    <p className="text-foreground font-medium">{story.clientName}</p>
                    <p className="text-sm text-muted-foreground">Client</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {story.createdAt?.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            </header>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mb-10 pb-10 border-b border-border/50">
              <Button
                variant={liked ? "default" : "outline"}
                size="lg"
                onClick={handleLike}
                className="gap-2 rounded-full"
              >
                <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                {liked ? "Liked" : "Like"}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleShare}
                className="gap-2 rounded-full"
              >
                <Share2 className="w-5 h-5" />
                Share
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full w-12 h-12"
              >
                <Bookmark className="w-5 h-5" />
              </Button>
            </div>

            {/* Excerpt */}
            <div className="mb-10">
              <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-light italic border-l-4 border-foreground/20 pl-6">
                "{story.excerpt}"
              </p>
            </div>

            {/* Content */}
            <div
              className="prose prose-lg dark:prose-invert max-w-none 
                prose-headings:font-display prose-headings:font-medium prose-headings:text-foreground
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground
                prose-blockquote:border-foreground/20 prose-blockquote:text-foreground/70 prose-blockquote:italic
                prose-img:rounded-2xl"
              dangerouslySetInnerHTML={{ __html: story.content }}
            />

            {/* Results Gallery */}
            {story.resultImages && story.resultImages.length > 0 && (
              <div className="mt-16">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Images className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-display font-medium text-foreground">
                    Results Gallery
                  </h2>
                </div>
                
                {/* Main Gallery Image */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-secondary/30 mb-4">
                  <img
                    src={story.resultImages[galleryIndex]}
                    alt={`Result ${galleryIndex + 1}`}
                    className="w-full h-full object-contain"
                  />
                  
                  {/* Navigation Arrows */}
                  {story.resultImages.length > 1 && (
                    <>
                      <button
                        onClick={() => setGalleryIndex((prev) => (prev === 0 ? story.resultImages!.length - 1 : prev - 1))}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 flex items-center justify-center hover:bg-background transition-colors"
                      >
                        <ChevronLeft className="w-6 h-6 text-foreground" />
                      </button>
                      <button
                        onClick={() => setGalleryIndex((prev) => (prev === story.resultImages!.length - 1 ? 0 : prev + 1))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 flex items-center justify-center hover:bg-background transition-colors"
                      >
                        <ChevronRight className="w-6 h-6 text-foreground" />
                      </button>
                    </>
                  )}
                  
                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-sm font-medium">
                    {galleryIndex + 1} / {story.resultImages.length}
                  </div>
                </div>
                
                {/* Thumbnails */}
                {story.resultImages.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {story.resultImages.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setGalleryIndex(index)}
                        className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          index === galleryIndex 
                            ? "border-primary ring-2 ring-primary/20" 
                            : "border-border/50 hover:border-foreground/30"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Bottom Actions */}
            <div className="mt-16 pt-10 border-t border-border/50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">Enjoyed this story?</span>
                  <Button
                    variant={liked ? "default" : "outline"}
                    onClick={handleLike}
                    className="gap-2 rounded-full"
                  >
                    <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                    {liked ? "Liked" : "Like this story"}
                  </Button>
                </div>
                <Link
                  to="/our-clients"
                  className="text-primary hover:underline flex items-center gap-2"
                >
                  Read more stories <ArrowLeft className="w-4 h-4 rotate-180" />
                </Link>
              </div>
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default StoryDetail;
