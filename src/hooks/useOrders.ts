import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      
      const unsubscribe = onSnapshot(q, 
        (snapshot) => {
          const ordersData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Order[];
          setOrders(ordersData);
          setLoading(false);
        },
        (err) => {
          console.error("Error fetching orders:", err);
          setError(err.message || "Failed to load orders");
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error("Error setting up orders listener:", err);
      setError("Failed to setup orders listener");
      setLoading(false);
    }
  }, []);

  return { orders, loading, error };
};
