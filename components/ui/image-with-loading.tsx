"use client"

import { useState } from "react"
import Image, { ImageProps } from "next/image"

interface ImageWithLoadingProps extends Omit<ImageProps, "src" | "onLoad"> {
  src: string | null | undefined
  /** When true, only gray placeholder is shown (no image). */
  showPlaceholderOnly?: boolean
}

/**
 * Next.js Image wrapper: no fallback image. Shows gray skeleton + blur while loading,
 * then fade-in. If src is null/undefined, shows only gray placeholder.
 */
export function ImageWithLoading({
  src,
  alt,
  className = "",
  showPlaceholderOnly = false,
  ...rest
}: ImageWithLoadingProps) {
  const [isLoading, setIsLoading] = useState(!!src && !showPlaceholderOnly)

  const wrapperClass = rest.fill
    ? "absolute inset-0 overflow-hidden bg-gray-200"
    : "relative overflow-hidden bg-gray-200"

  if (!src || showPlaceholderOnly) {
    return (
      <div
        className={`bg-gray-200 animate-pulse ${rest.fill ? "absolute inset-0" : ""} ${className}`}
        aria-hidden
      />
    )
  }

  return (
    <div className={wrapperClass}>
      <Image
        src={src}
        alt={alt}
        className={`duration-700 ease-in-out object-cover ${
          isLoading
            ? "scale-110 blur-2xl grayscale opacity-0"
            : "scale-100 blur-0 grayscale-0 opacity-100"
        } ${className}`}
        onLoad={() => setIsLoading(false)}
        {...rest}
      />
    </div>
  )
}
