"use client";

import { useState, useEffect } from "react";
import { ClientStory } from "@/types/story";
import { clientStories } from "@/data/stories";

export const useStories = (publishedOnly = true) => {
  const [stories, setStories] = useState<ClientStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate network delay
    const timer = setTimeout(() => {
      setStories(publishedOnly ? clientStories.filter(s => s.isPublished) : clientStories);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [publishedOnly]);

  return { stories, loading, error };
};
