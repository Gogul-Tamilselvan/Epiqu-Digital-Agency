import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Building2 } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ClientStory } from "@/types/story";
import { Skeleton } from "@/components/ui/skeleton";

const StoryDetail = () => {
  const { id } = useParams();
  const [story, setStory] = useState<ClientStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStory = async () => {
      if (!id) return;

      try {
        const docRef = doc(db, "stories", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setStory({
            id: docSnap.id,
            ...data,
            createdAt: data.createdAt?.toDate() || new Date(),
            updatedAt: data.updatedAt?.toDate() || new Date(),
          } as ClientStory);
        } else {
          setError("Story not found");
        }
      } catch (err) {
        console.error("Error fetching story:", err);
        setError("Failed to load story");
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, [id]);

  if (loading) {
    return (
      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6 max-w-4xl">
            <Skeleton className="h-8 w-32 mb-8" />
            <Skeleton className="aspect-[21/9] rounded-2xl mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <div className="flex gap-4 mb-8">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-32" />
            </div>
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
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all stories
            </Link>

            {/* Cover Image */}
            <div className="aspect-[21/9] rounded-2xl overflow-hidden mb-8">
              <img
                src={story.coverImage || "/placeholder.svg"}
                alt={story.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Header */}
            <header className="mb-8">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                {story.industry}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-foreground tracking-tight mb-4">
                {story.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  {story.clientName}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {story.createdAt?.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </header>

            {/* Excerpt */}
            <p className="text-xl text-muted-foreground leading-relaxed mb-8 border-l-4 border-primary pl-6">
              {story.excerpt}
            </p>

            {/* Content */}
            <div
              className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-medium prose-p:text-muted-foreground prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: story.content }}
            />
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default StoryDetail;
