"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { useState } from "react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const recaptchaKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          {recaptchaKey ? (
            <GoogleReCaptchaProvider reCaptchaKey={recaptchaKey}>
              {children}
            </GoogleReCaptchaProvider>
          ) : (
            children
          )}
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}
