import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Blog } from "@/hooks/useBlogs";
import { hardcodedBlogs } from "@/data/blogs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Clock, Eye, Heart, Share2, Bookmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num?.toString() || "0";
};

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        if (!id) return;
        
        // First check hardcoded blogs
        const hardcoded = hardcodedBlogs.find(b => b.id === id);
        if (hardcoded) {
          setBlog(hardcoded);
          setLikeCount(hardcoded.likes || 0);
          setLoading(false);
          return;
        }

        const docRef = doc(db, "blogs", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const blogData = { id: docSnap.id, ...docSnap.data() } as Blog;
          setBlog(blogData);
          setLikeCount(blogData.likes || 0);
          
          try {
            await updateDoc(docRef, { views: increment(1) });
          } catch (viewErr) {
             console.warn("Could not update view count:", viewErr);
          }
        }
      } catch (error) {
        console.error("Error fetching blog post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();

    const likedBlogs = JSON.parse(localStorage.getItem("likedBlogs") || "[]");
    setLiked(likedBlogs.includes(id));
  }, [id]);

  const handleLike = async () => {
    if (!id || !blog) return;
    
    const likedBlogs = JSON.parse(localStorage.getItem("likedBlogs") || "[]");
    
    try {
      const hardcoded = hardcodedBlogs.find(b => b.id === id);
      if (hardcoded) {
        // Just state update for hardcoded
        if (liked) {
          setLikeCount(prev => Math.max(0, prev - 1));
          setLiked(false);
          localStorage.setItem("likedBlogs", JSON.stringify(likedBlogs.filter((b: string) => b !== id)));
        } else {
          setLikeCount(prev => prev + 1);
          setLiked(true);
          localStorage.setItem("likedBlogs", JSON.stringify([...likedBlogs, id]));
        }
        return;
      }

      const docRef = doc(db, "blogs", id);
      
      if (liked) {
        await updateDoc(docRef, { likes: increment(-1) });
        setLikeCount(prev => Math.max(0, prev - 1));
        setLiked(false);
        localStorage.setItem("likedBlogs", JSON.stringify(likedBlogs.filter((b: string) => b !== id)));
      } else {
        await updateDoc(docRef, { likes: increment(1) });
        setLikeCount(prev => prev + 1);
        setLiked(true);
        localStorage.setItem("likedBlogs", JSON.stringify([...likedBlogs, id]));
      }
    } catch (err) {
      console.error("Error updating likes:", err);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: blog?.title,
        text: blog?.excerpt,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied to clipboard!" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0E0B] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#9CF08B] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#0A0E0B] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl text-white font-display mb-4">Article Not Found</h1>
        <p className="text-zinc-500 mb-8">The editorial you're looking for doesn't exist or has been removed.</p>
        <Link to="/blog" className="px-6 py-3 bg-[#9CF08B] text-black font-semibold rounded-full hover:bg-white transition-colors">
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} | EpiqU Editorial</title>
        <meta name="description" content={blog.excerpt} />
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden flex flex-col">
        {/* Glow ambients */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <Navbar />

        <main className="pt-40 pb-24 relative z-10 flex-1">
          <article className="container mx-auto px-6 max-w-4xl">
            {/* Back Button */}
            <Link to="/blog" className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#9CF08B] transition-colors font-medium text-sm mb-12">
              <ArrowLeft className="w-4 h-4" /> Back to Articles
            </Link>

            {/* Header */}
            <header className="mb-12">
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#9CF08B] mb-6">
                 <span className="flex items-center gap-1.5 bg-[#9CF08B]/10 px-3 py-1.5 rounded-full border border-[#9CF08B]/20">
                    <Clock className="w-3.5 h-3.5" />
                    {Math.max(1, Math.ceil((blog.content?.length || 0) / 1000))} MIN READ
                 </span>
                 <span className="flex items-center gap-1.5 bg-[#9CF08B]/10 px-3 py-1.5 rounded-full border border-[#9CF08B]/20">
                    <Eye className="w-3.5 h-3.5" />
                    {formatNumber((blog.views || 0) + 1)} VIEWS
                 </span>
                 <span className="flex items-center gap-1.5 bg-[#9CF08B]/10 px-3 py-1.5 rounded-full border border-[#9CF08B]/20">
                    <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
                    {formatNumber(likeCount)} LIKES
                 </span>
                 <span className="text-zinc-500 w-full sm:w-auto text-left mt-2 sm:mt-0 border-l-0 sm:border-l border-white/20 sm:pl-4">
                    {blog.createdAt?.toDate 
                      ? blog.createdAt.toDate().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) 
                      : (blog.createdAt instanceof Date 
                          ? blog.createdAt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) 
                          : "")}
                 </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-6 leading-tight">
                {blog.title}
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 font-medium leading-relaxed">
                {blog.excerpt}
              </p>
              
              {/* Author Line */}
              <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/10">
                 <div className="w-12 h-12 rounded-full bg-[#111] border border-white/20 flex items-center justify-center text-lg font-bold text-[#9CF08B] shadow-lg">
                    {blog.author?.charAt(0) || "E"}
                 </div>
                 <div>
                    <h4 className="text-white font-bold">{blog.author || "EpiqU Editorial"}</h4>
                    <p className="text-sm text-zinc-500">Publication Team</p>
                 </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-8 pt-8 border-t border-white/10">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    liked 
                      ? "bg-[#9CF08B] text-black shadow-[0_0_15px_rgba(156,240,139,0.3)]" 
                      : "bg-[#111] text-white border border-white/10 hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                  {liked ? "Liked" : "Like"}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-[#111] text-white border border-white/10 hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5 transition-all duration-300"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
                <button
                  className="flex items-center justify-center w-12 h-12 rounded-full font-medium bg-[#111] text-white border border-white/10 hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5 transition-all duration-300"
                >
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Cover Image */}
            {blog.coverImage && (
              <div className="w-full aspect-video rounded-3xl overflow-hidden mb-16 border border-white/10 shadow-2xl relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E0B]/50 to-transparent z-10" />
                  <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
              </div>
            )}

            {/* Content Body */}
            <div 
              className="prose prose-invert prose-lg max-w-none 
                prose-p:text-zinc-300 prose-p:leading-relaxed prose-p:mb-8
                prose-headings:text-white prose-headings:font-display prose-headings:mt-12 prose-headings:mb-6
                prose-a:text-[#9CF08B] hover:prose-a:text-white 
                prose-blockquote:border-[#9CF08B] prose-blockquote:bg-[#9CF08B]/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:my-10
                prose-strong:text-[#9CF08B] prose-strong:font-bold
                prose-img:rounded-3xl prose-img:my-12"
              dangerouslySetInnerHTML={{ __html: blog.content || "" }}
            />

            {/* Bottom Actions */}
            <div className="mt-16 pt-10 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="text-zinc-400 font-medium tracking-wide">Enjoyed this article?</span>
                  <button
                    onClick={handleLike}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      liked 
                        ? "bg-[#9CF08B] text-black shadow-[0_0_15px_rgba(156,240,139,0.3)]" 
                        : "bg-[#111] text-white border border-white/10 hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                    {liked ? "Liked" : "Like this article"}
                  </button>
                </div>
                <Link
                  to="/blog"
                  className="text-[#9CF08B] hover:text-white transition-colors flex items-center gap-2 font-medium"
                >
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
