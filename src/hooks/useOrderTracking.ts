"use client";

import { useState } from "react";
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

    // Mock
    setError("No order found with this tracking ID. Please check and try again.");
    setLoading(false);
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setSearched(false);
  };

  return { trackOrder, result, loading, error, searched, reset };
};
