"use client";

import { cn } from "@/lib/utils";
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
          className="w-full h-full drop-shadow-[0_0_15px_rgba(0,255,100,0.8)]"
        >
          <path
            d="M25 35L50 75L75 35"
            stroke="hsl(var(--primary))"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M40 20L60 20"
            stroke="hsl(var(--primary))"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}