"use client";

import { useState, useEffect } from "react";

export interface CurrencyInfo {
  code: string;
  symbol: string;
  rate: number; // Rate relative to INR (INR = 1)
  loading: boolean;
}

// Fallback rates if API fails
const FALLBACK_RATES: Record<string, { symbol: string; rate: number }> = {
  INR: { symbol: "₹", rate: 1 },
  USD: { symbol: "$", rate: 0.012 },
  EUR: { symbol: "€", rate: 0.011 },
  GBP: { symbol: "£", rate: 0.0095 },
  AED: { symbol: "AED", rate: 0.044 },
  SGD: { symbol: "S$", rate: 0.016 },
  AUD: { symbol: "A$", rate: 0.019 },
  CAD: { symbol: "C$", rate: 0.017 },
};

// Detect user's country currency using IP geolocation
const detectCurrencyCode = async (): Promise<string> => {
  try {
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();
    return data.currency || "INR";
  } catch {
    return "INR";
  }
};

// Fetch live rates from a free API (relative to INR base)
const fetchRate = async (targetCode: string): Promise<number> => {
  if (targetCode === "INR") return 1;
  try {
    const res = await fetch(
      `https://api.frankfurter.app/latest?from=INR&to=${targetCode}`
    );
    const data = await res.json();
    return data.rates?.[targetCode] || FALLBACK_RATES[targetCode]?.rate || 0.012;
  } catch {
    return FALLBACK_RATES[targetCode]?.rate || 0.012;
  }
};

export const useCurrency = () => {
  const [currency, setCurrency] = useState<CurrencyInfo>({
    code: "INR",
    symbol: "₹",
    rate: 1,
    loading: true,
  });

  useEffect(() => {
    (async () => {
      const code = await detectCurrencyCode();
      const symbol = FALLBACK_RATES[code]?.symbol || code;
      const rate = await fetchRate(code);
      setCurrency({ code, symbol, rate, loading: false });
    })();
  }, []);

  // Converts an INR amount (number) to the user's currency and formats it
  const formatPrice = (inrAmount: number): string => {
    const converted = inrAmount * currency.rate;
    // Special formatting for currencies with decimal conventions
    const formatted = converted < 10
      ? converted.toFixed(2)
      : Math.round(converted).toLocaleString();
    return `${currency.symbol}${formatted}`;
  };

  // Parses a price string to INR number (handles ₹, $, etc.)
  const parseToINR = (priceStr: string): number => {
    return parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
  };

  return { currency, formatPrice, parseToINR };
};
