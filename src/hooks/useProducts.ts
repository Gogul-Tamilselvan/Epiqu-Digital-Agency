import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  reviews: string;
  color: string;
  accent: string;
  iconName: string;
  imageLink?: string;
  demoUrl?: string;
  description?: string;
  downloads?: number;
  published: boolean;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: any;
}

export const useProducts = (publishedOnly = false) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      let q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
      
      if (publishedOnly) {
        q = query(collection(db, 'products'), where('published', '==', true));
      }

      const unsubscribe = onSnapshot(q, 
        (snapshot) => {
          let productsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Product[];

          // Sort in memory to bypass Firebase Composite Index requirement
          if (publishedOnly) {
             productsData.sort((a, b) => {
                const dA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
                const dB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
                return dB - dA;
             });
          }

          setProducts(productsData);
          setLoading(false);
        },
        (err) => {
          console.error("Error fetching products:", err);
          setError(err.message || "Failed to load products");
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error("Error setting up products listener:", err);
      setError("Failed to setup products listener");
      setLoading(false);
    }
  }, [publishedOnly]);

  return { products, loading, error };
};
