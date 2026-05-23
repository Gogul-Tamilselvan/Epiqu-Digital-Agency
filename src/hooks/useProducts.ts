"use client";

import { useState, useEffect } from 'react';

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Return empty or mock products
    setProducts([]);
    setLoading(false);
  }, [publishedOnly]);

  return { products, loading, error };
};
