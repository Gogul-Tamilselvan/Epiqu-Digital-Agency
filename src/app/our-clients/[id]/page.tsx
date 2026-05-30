import { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Eye, Heart, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { clientStories } from "@/data/stories";
import CaseStudyGallery from "@/components/CaseStudyGallery";

type Props = {
  params: Promise<{ id: string }>
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num?.toString() || "0";
};

// Generate Metadata for SEO dynamically
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = await params;
  const story = clientStories.find((s) => s.id === resolvedParams.id);
  
  if (!story) {
    return {
      title: "Story Not Found | EpiqU",
    };
  }

  return {
    title: `${story.title} | EpiqU Case Studies`,
    description: story.excerpt,
    openGraph: {
      title: story.title,
      description: story.excerpt,
      images: [story.coverImage || ""],
    },
  };
}

export async function generateStaticParams() {
  return clientStories
    .filter(story => story.published)
    .map(story => ({ id: story.id }));
}

export default async function StoryDetail({ params }: Props) {
  const resolvedParams = await params;
  const story = clientStories.find((s) => s.id === resolvedParams.id);

  if (!story) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-6">
              <Eye className="w-10 h-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-display text-foreground mb-4">
              Story not found
            </h1>
            <Link
              href="/our-clients"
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

  const readTime = Math.max(1, Math.ceil((story.content?.length || 0) / 1000));

  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        <Navbar />
        <main className="pt-40 pb-16">
          <article className="container mx-auto px-6 max-w-4xl">
            {/* Back Link */}
            <Link
              href="/our-clients"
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
                <span className="px-4 py-2 bg-background/90 text-foreground rounded-full text-sm font-medium border border-border/50">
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

            {/* Results Gallery (Client Component) */}
            <CaseStudyGallery images={story.resultImages || []} />

            {/* Bottom Actions */}
            <div className="mt-16 pt-10 border-t border-border/50">
              <div className="flex items-center justify-end">
                <Link
                  href="/our-clients"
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
}
