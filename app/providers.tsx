"use client";
import DonationBubble from "@/components/donationBubble";
import { ScrollProvider } from "@/context/scrollContext";
import Loader from "@/lib/loader";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { ThemeProvider } from "next-themes";
import { ReactNode, useEffect, useState } from "react";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const handleStart = () => setLoading(true);
    const handleComplete = () => setLoading(false);

    window.addEventListener("beforeunload", handleStart);
    window.addEventListener("load", handleComplete);

    // Prefetch non-critical resources
    const prefetchNonCriticalResources = () => {
      const nonCriticalResources = ["/downloads", "/about", "/tutorials"];

      nonCriticalResources.forEach((href) => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.href = href;
        document.head.appendChild(link);
      });
    };

    // Execute optimizations after a delay to not block initial render
    const timer = setTimeout(() => {
      prefetchNonCriticalResources();
    }, 1000);

    return () => {
      window.removeEventListener("beforeunload", handleStart);
      window.removeEventListener("load", handleComplete);
      clearTimeout(timer);
    };
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        <ScrollProvider>
          {loading && <Loader />}
          <DonationBubble>{children}</DonationBubble>
        </ScrollProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
