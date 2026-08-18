import React, { useState } from 'react';

export default function SafeImage({ src, alt, className, placeholderFallback }) {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  if (hasError || !src) {
    // Return a clean fallback placeholder that fits the dimensions
    if (placeholderFallback) {
       return placeholderFallback;
    }
    return (
      <div className={`flex items-center justify-center bg-blue-50 border border-blue-100 ${className}`}>
        <span className="text-blue-300 font-medium text-sm">Image Unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || "Image"}
      className={className}
      onError={handleError}
    />
  );
}
