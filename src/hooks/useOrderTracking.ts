import { useState } from "react";
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Order } from "@/hooks/useOrders";

export const useOrderTracking = () => {
  const [result, setResult] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const trackOrder = async (trackingId: string) => {
    if (!trackingId.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setSearched(true);

    const id = trackingId.trim().toUpperCase();

    try {
      // 1. Try querying by trackingId field first
      const q = query(
        collection(db, "orders"),
        where("trackingId", "==", id)
      );
      const snap = await getDocs(q);

      if (!snap.empty) {
        const docSnap = snap.docs[0];
        setResult({ id: docSnap.id, ...docSnap.data() } as Order);
        setLoading(false);
        return;
      }

      // 2. Fallback: try looking up by document ID directly
      const docRef = doc(db, "orders", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setResult({ id: docSnap.id, ...docSnap.data() } as Order);
      } else {
        setError("No order found with this tracking ID. Please check and try again.");
      }
    } catch (err: any) {
      console.error("Order tracking error:", err);
      setError(`Error: ${err?.message || "Could not fetch order. Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setSearched(false);
  };

  return { trackOrder, result, loading, error, searched, reset };
};
