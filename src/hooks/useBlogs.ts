"use client";

import { useState, useEffect } from 'react';
import { hardcodedBlogs } from '@/data/blogs';

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  published: boolean;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: any;
  likes?: number;
  views?: number;
}

export const useBlogs = (publishedOnly = false) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let allBlogs = [...hardcodedBlogs];

    allBlogs.sort((a, b) => {
      const dA = (a.createdAt as any)?.toMillis ? (a.createdAt as any).toMillis() : (a.createdAt instanceof Date ? a.createdAt.getTime() : 0);
      const dB = (b.createdAt as any)?.toMillis ? (b.createdAt as any).toMillis() : (b.createdAt instanceof Date ? b.createdAt.getTime() : 0);
      return dB - dA;
    });

    setBlogs(publishedOnly ? allBlogs.filter(b => b.published) : allBlogs);
    setLoading(false);
  }, [publishedOnly]);

  return { blogs, loading, error };
};
