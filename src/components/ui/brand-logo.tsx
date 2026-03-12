"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden", className)}>
      {!imgError ? (
        <img
          src="/logo.png"
          alt="VC Health Logo"
          className="w-full h-full object-contain"
          onError={() => setImgError(true)}
        />
      ) : (
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_8px_rgba(210,255,82,0.5)]"
        >
          <rect width="100" height="100" rx="20" fill="white" fillOpacity="0.05" />
          <path
            d="M30 30L50 70L70 30"
            stroke="hsl(var(--primary))"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30 70L70 70"
            stroke="hsl(var(--primary))"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
