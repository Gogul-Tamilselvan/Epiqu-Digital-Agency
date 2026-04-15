import { Helmet } from "react-helmet-async";
import { Clock, ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useBlogs } from "@/hooks/useBlogs";
import { Skeleton } from "@/components/ui/skeleton";

const Blog = () => {
  const { blogs, loading, error } = useBlogs(true);

  return (
    <>
      <Helmet>
        <title>Insights & Articles | EpiqU</title>
        <meta
          name="description"
          content="Read our latest insights, strategies, and industry news."
        />
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden flex flex-col">
        {/* Ambient Dark Glows */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />

        <main className="pt-40 pb-24 relative z-10 flex-1">
          <div className="container mx-auto px-6 max-w-7xl">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-[#9CF08B]/10 border border-[#9CF08B]/30 text-[#9CF08B] rounded-full text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(156,240,139,0.1)]">
                Our Blog
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-6">
                Insights & Strategies
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 font-medium">
                 Deep dives into marketing, branding, and digital growth from the industry's top technical minds.
              </p>
            </div>

            {/* Blogs List */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-[#111]/80 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border border-white/5 flex flex-col h-[450px]">
                    <Skeleton className="h-56 w-full rounded-none bg-white/5" />
                    <div className="p-8 flex-1">
                      <Skeleton className="h-4 w-1/4 mb-4 bg-white/5" />
                      <Skeleton className="h-8 w-full mb-3 bg-white/5" />
                      <Skeleton className="h-4 w-full mb-2 bg-white/5" />
                      <Skeleton className="h-4 w-2/3 bg-white/5" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-16">
                 <p className="text-red-400">{error}</p>
              </div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-16">
                  <BookOpen className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                  <p className="text-zinc-400 font-medium tracking-wide">No articles published yet. Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog, index) => (
                  <Link
                    key={blog.id}
                    to={`/blog/${blog.id}`}
                    className="group block animate-fade-in h-full"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <article className="relative h-full flex flex-col bg-[#111]/80 backdrop-blur-3xl rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-[#9CF08B]/30 transition-all duration-500 shadow-[0_15px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(156,240,139,0.1)] hover:-translate-y-2 group/article">
                      
                      {/* Cover Image */}
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={blog.coverImage || "/placeholder.svg"}
                          alt={blog.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E0B] via-transparent to-transparent opacity-80" />
                        
                        {/* Interactive Arrow */}
                        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-white/10 shadow-lg group-hover/article:bg-[#9CF08B] group-hover/article:border-[#9CF08B]">
                          <ArrowUpRight className="w-5 h-5 text-white group-hover/article:text-[#050A06]" />
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-8 flex flex-col flex-1">
                        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#9CF08B] mb-4">
                          <span className="flex items-center gap-1.5 bg-[#9CF08B]/10 px-3 py-1.5 rounded-full border border-[#9CF08B]/20">
                            <Clock className="w-3.5 h-3.5" />
                            {Math.max(1, Math.ceil((blog.content?.length || 0) / 1000))} MIN READ
                          </span>
                        </div>

                        <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-4 line-clamp-2 group-hover:text-[#9CF08B] transition-colors duration-300 leading-snug">
                          {blog.title}
                        </h3>

                        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-6 font-medium">
                          {blog.excerpt}
                        </p>

                        <div className="flex items-center justify-between pt-5 mt-auto border-t border-white/10">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#111] border border-white/20 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                              {blog.author?.charAt(0) || "E"}
                            </div>
                            <span className="text-sm font-bold text-white tracking-wide">{blog.author || "EpiqU Editorial"}</span>
                          </div>
                          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                            {blog.createdAt?.toDate 
                              ? blog.createdAt.toDate().toLocaleDateString("en-US", { month: "short", day: "numeric" }) 
                              : (blog.createdAt instanceof Date 
                                  ? blog.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric" }) 
                                  : "Today")}
                          </span>
                        </div>
                      </div>

                    </article>
                  </Link>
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

export default Blog;
