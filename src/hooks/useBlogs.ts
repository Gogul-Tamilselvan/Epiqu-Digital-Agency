import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      let q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
      
      if (publishedOnly) {
        q = query(collection(db, 'blogs'), where('published', '==', true));
      }

      const unsubscribe = onSnapshot(q, 
        (snapshot) => {
          let blogsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Blog[];

          // Combine with hardcoded blogs
          const allBlogs = [...blogsData, ...hardcodedBlogs];

          // Sort in memory to bypass Firebase Composite Index requirement
          allBlogs.sort((a, b) => {
            const dA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt instanceof Date ? a.createdAt.getTime() : 0);
            const dB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt instanceof Date ? b.createdAt.getTime() : 0);
            return dB - dA;
          });

          setBlogs(publishedOnly ? allBlogs.filter(b => b.published) : allBlogs);
          setLoading(false);
        },
        (err) => {
          console.error("Error fetching blogs:", err);
          setError(err.message || "Failed to load blogs");
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error("Error setting up blogs listener:", err);
      setError("Failed to setup blogs listener");
      setLoading(false);
    }
  }, [publishedOnly]);

  return { blogs, loading, error };
};
