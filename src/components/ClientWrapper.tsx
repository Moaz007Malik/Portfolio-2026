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

const AnimatedBackground = dynamic(() => import("@/components/AnimatedBackground"), {
  ssr: false,
});

const GrainOverlay = dynamic(() => import("@/components/GrainOverlay"), {
  ssr: false,
});

interface ClientWrapperProps {
  children: React.ReactNode;
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [showEffects, setShowEffects] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => setShowEffects(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const showPreloader = isMounted && isLoading;

  return (
    <>
      {showEffects && (
        <>
          <AnimatedBackground />
          <GrainOverlay />
        </>
      )}
      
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
