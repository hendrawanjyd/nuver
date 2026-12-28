"use client";

import React, { useState, useEffect, useRef } from "react";

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
  variant?: "dark" | "light";
}

export default function SkeletonImage({
  containerClassName = "",
  className = "",
  variant = "dark",
  alt = "",
  ...props
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (imgRef.current && imgRef.current.complete) {
        setLoaded(true);
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [props.src]);

  const skeletonClass =
    variant === "dark" ? "skeleton-dark" : "skeleton-light";

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-10 ${skeletonClass}`}
        />
      )}
      <img
        ref={imgRef}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        {...props}
      />
    </div>
  );
}
