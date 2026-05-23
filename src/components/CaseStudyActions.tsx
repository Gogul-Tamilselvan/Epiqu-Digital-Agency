"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Share2, Bookmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CaseStudyActions({ 
  initialLikes, 
  title, 
  excerpt 
}: { 
  initialLikes: number;
  title: string;
  excerpt: string;
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikes);
  const { toast } = useToast();

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title,
        text: excerpt,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: "Link copied to clipboard!" });
    }
  };

  return (
    <div className="flex items-center gap-3 mb-10 pb-10 border-b border-border/50">
      <Button
        variant={liked ? "default" : "outline"}
        size="lg"
        onClick={handleLike}
        className="gap-2 rounded-full"
      >
        <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
        {liked ? "Liked" : "Like"} ({likeCount})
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
  );
}
