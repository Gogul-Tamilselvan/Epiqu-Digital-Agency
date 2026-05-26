import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TableOfContents from "@/components/TableOfContents";
import { hardcodedBlogs } from "@/data/blogs";
import BlogActions from "./BlogActions";

interface Props {
  params: Promise<{ id: string }>;
}

// Generate static params for all published blogs
export async function generateStaticParams() {
  return hardcodedBlogs
    .filter((b) => b.published)
    .map((b) => ({ id: b.id }));
}

// Generate per-post metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = hardcodedBlogs.find((b) => b.id === id && b.published);
  if (!blog) return { title: "Blog Post Not Found | EpiqU" };

  const url = `https://epiqu.in/blog/${blog.id}`;

  return {
    title: blog.title,
    description: blog.excerpt.slice(0, 160),
    authors: [{ name: blog.author || "EpiqU Editorial" }],
    openGraph: {
      title: blog.title,
      description: blog.excerpt.slice(0, 160),
      url,
      type: "article",
      siteName: "EpiqU Digital Agency",
      publishedTime: blog.createdAt.toISOString(),
      authors: [blog.author || "EpiqU Editorial"],
      images: blog.coverImage
        ? [{ url: blog.coverImage, width: 1200, height: 630, alt: blog.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt.slice(0, 160),
      images: blog.coverImage ? [blog.coverImage] : undefined,
    },
    alternates: {
      canonical: url,
    },
  };
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num?.toString() || "0";
};

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const blog = hardcodedBlogs.find((b) => b.id === id && b.published);
  if (!blog) notFound();

  const readTime = Math.max(1, Math.ceil((blog.content?.length || 0) / 1000));
  const url = `https://epiqu.in/blog/${blog.id}`;

  // Article JSON-LD
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.coverImage
      ? `https://epiqu.in${blog.coverImage}`
      : "https://epiqu.in/og-image.jpg",
    datePublished: blog.createdAt.toISOString(),
    author: {
      "@type": "Person",
      name: blog.author || "EpiqU Editorial",
    },
    publisher: {
      "@type": "Organization",
      name: "EpiqU Digital Agency",
      url: "https://epiqu.in",
      logo: { "@type": "ImageObject", url: "https://epiqu.in/logo.png" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://epiqu.in" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://epiqu.in/blog" },
      { "@type": "ListItem", position: 3, name: blog.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden flex flex-col">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#0041c1]/5 rounded-full blur-[150px] pointer-events-none" />
        <Navbar />

        <main className="pt-40 pb-24 relative z-10 flex-1">
          <article className="container mx-auto px-6 max-w-4xl">
            {/* Back Button */}
            <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#0041c1] transition-colors font-medium text-sm mb-12">
              <ArrowLeft className="w-4 h-4" /> Back to Articles
            </Link>

            {/* Header */}
            <header className="mb-12">
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#0041c1] mb-6">
                <span className="flex items-center gap-1.5 bg-[#0041c1]/10 px-3 py-1.5 rounded-full border border-[#0041c1]/20">
                  <Clock className="w-3.5 h-3.5" />
                  {readTime} MIN READ
                </span>
                <span className="flex items-center gap-1.5 bg-[#0041c1]/10 px-3 py-1.5 rounded-full border border-[#0041c1]/20">
                  <Eye className="w-3.5 h-3.5" />
                  {formatNumber((blog.views || 0) + 1)} VIEWS
                </span>
                <span className="text-zinc-500 w-full sm:w-auto text-left mt-2 sm:mt-0 border-l-0 sm:border-l border-white/20 sm:pl-4">
                  {blog.createdAt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 leading-tight">
                {blog.title}
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 font-medium leading-relaxed">
                {blog.excerpt}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="w-12 h-12 rounded-full bg-[#111] border border-white/20 flex items-center justify-center text-lg font-bold text-[#0041c1] shadow-lg">
                  {(blog.author || "E").charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{blog.author || "EpiqU Editorial"}</h4>
                  <p className="text-sm text-zinc-500">Publication Team</p>
                </div>
              </div>

              {/* Client-side interactive actions */}
              <BlogActions blogId={blog.id} blogTitle={blog.title} blogExcerpt={blog.excerpt} initialLikes={blog.likes || 0} />
            </header>

            {/* Cover Image */}
            {blog.coverImage && (
              <div className="w-full aspect-video rounded-3xl overflow-hidden mb-16 border border-white/10 shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E0B]/50 to-transparent z-10" />
                <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
              </div>
            )}

            {/* Content with TOC */}
            <div className="flex flex-col lg:flex-row gap-12 relative items-start">
              <div
                className="prose prose-invert prose-lg max-w-none flex-1 min-w-0
                  prose-p:text-zinc-300 prose-p:leading-relaxed prose-p:mb-8
                  prose-headings:text-white prose-headings:font-display prose-headings:mt-12 prose-headings:mb-6
                  prose-a:text-[#0041c1] hover:prose-a:text-white
                  prose-blockquote:border-[#0041c1] prose-blockquote:bg-[#0041c1]/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:my-10
                  prose-strong:text-[#0041c1] prose-strong:font-bold
                  prose-img:rounded-3xl prose-img:my-12 scroll-mt-24"
                dangerouslySetInnerHTML={{ __html: blog.content || "" }}
              />
              <TableOfContents />
            </div>

            {/* Bottom */}
            <div className="mt-16 pt-10 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <span className="text-zinc-400 font-medium tracking-wide">Enjoyed this article?</span>
                <Link href="/blog" className="text-[#0041c1] hover:text-white transition-colors flex items-center gap-2 font-medium">
                  Read more articles <ArrowLeft className="w-4 h-4 rotate-180" />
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
