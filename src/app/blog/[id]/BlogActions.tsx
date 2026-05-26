"use client";

import { useState } from "react";
import { Heart, Share2, Bookmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BlogActionsProps {
  blogId: string;
  blogTitle: string;
  blogExcerpt: string;
  initialLikes: number;
}

export default function BlogActions({ blogId, blogTitle, blogExcerpt, initialLikes }: BlogActionsProps) {
  const [liked, setLiked] = useState(() => {
    if (typeof window === "undefined") return false;
    const likedBlogs = JSON.parse(localStorage.getItem("likedBlogs") || "[]");
    return likedBlogs.includes(blogId);
  });
  const [likeCount, setLikeCount] = useState(initialLikes);
  const { toast } = useToast();

  const handleLike = () => {
    const likedBlogs = JSON.parse(localStorage.getItem("likedBlogs") || "[]");
    if (liked) {
      setLikeCount((prev) => Math.max(0, prev - 1));
      setLiked(false);
      localStorage.setItem("likedBlogs", JSON.stringify(likedBlogs.filter((b: string) => b !== blogId)));
    } else {
      setLikeCount((prev) => prev + 1);
      setLiked(true);
      localStorage.setItem("likedBlogs", JSON.stringify([...likedBlogs, blogId]));
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({ title: blogTitle, text: blogExcerpt, url: window.location.href });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied to clipboard!" });
    }
  };

  return (
    <div className="flex items-center gap-3 mt-8 pt-8 border-t border-white/10">
      <button
        onClick={handleLike}
        className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
          liked
            ? "bg-[#0041c1] text-white shadow-[0_0_15px_rgba(0,65,193,0.3)]"
            : "bg-[#111] text-white border border-white/10 hover:border-[#0041c1]/50 hover:bg-[#0041c1]/5"
        }`}
      >
        <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
        {liked ? "Liked" : "Like"} ({likeCount})
      </button>
      <button
        onClick={handleShare}
        className="flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-[#111] text-white border border-white/10 hover:border-[#0041c1]/50 hover:bg-[#0041c1]/5 transition-all duration-300"
      >
        <Share2 className="w-5 h-5" />
        Share
      </button>
      <button className="flex items-center justify-center w-12 h-12 rounded-full font-medium bg-[#111] text-white border border-white/10 hover:border-[#0041c1]/50 hover:bg-[#0041c1]/5 transition-all duration-300">
        <Bookmark className="w-5 h-5" />
      </button>
    </div>
  );
}
