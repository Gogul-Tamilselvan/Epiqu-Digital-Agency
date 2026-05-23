"use client";

import { useState, useEffect } from 'react';

export interface Order {
  id: string;
  customerEmail: string;
  trackingId: string;
  paymentMethod: string;
  items: Array<{
    productId: string;
    productTitle: string;
    price: string;
    quantity: number;
  }>;
  totalAmount: number;
  razorpayPaymentId: string;
  status: 'pending_fulfillment' | 'fulfilled';
  createdAt: any;
}

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Mock data for frontend
    setOrders([]);
    setLoading(false);
  }, []);

  return { orders, loading, error };
};
