"use client";

import { useState, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), {
  ssr: false,
});

interface ClientWrapperProps {
  children: React.ReactNode;
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const showPreloader = isMounted && isLoading;

  return (
    <>
      <CustomCursor />
      
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      
      <SmoothScroll>
        <div
          className={`transition-opacity duration-500 ${
            showPreloader ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          inert={showPreloader ? true : undefined}
        >
          {children}
        </div>
      </SmoothScroll>
    </>
  );
}
