import React, { useState, useEffect } from 'react';
import { getCachedImageUrl } from '../utils/imageUtils';

interface CachedImageProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
}

export const CachedImage: React.FC<CachedImageProps> = ({
  src,
  alt,
  className = '',
  fallbackSrc = '/placeholder-plant.jpg',
  loading = 'lazy',
  onLoad,
  onError,
}) => {
  const [imageSrc, setImageSrc] = useState<string>(fallbackSrc);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!src) {
      setImageSrc(fallbackSrc);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setHasError(false);

    const loadImage = async () => {
      try {
        // Check if it's an external URL (like Unsplash)
        const isExternalUrl = src.startsWith('http') && !src.includes('localhost');
        
        if (isExternalUrl) {
          // For external URLs, try direct URL first
          setImageSrc(src);
          setIsLoading(false);
          onLoad?.();
        } else {
          // For internal URLs, use caching
          const cachedUrl = await getCachedImageUrl(src);
          setImageSrc(cachedUrl);
          setIsLoading(false);
          onLoad?.();
        }
      } catch (error) {
        console.warn('Failed to load cached image:', src, error);
        // Fallback to direct URL
        setImageSrc(src);
        setIsLoading(false);
        onLoad?.();
      }
    };

    loadImage();
  }, [src, fallbackSrc, onLoad, onError, retryCount]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={`${className} ${isLoading ? 'opacity-50' : 'opacity-100'} transition-opacity duration-300`}
      loading={loading}
      onError={() => {
        if (!hasError && retryCount < 2) {
          console.warn('Image failed to load, retrying...', src);
          setRetryCount(prev => prev + 1);
          setHasError(false);
        } else if (!hasError) {
          console.warn('Image failed to load, using fallback:', src);
          setImageSrc(fallbackSrc);
          setHasError(true);
          onError?.();
        } else {
          // If fallback also fails, don't log again to avoid spam
          console.debug('Fallback image also failed to load');
        }
      }}
      onLoad={() => {
        setIsLoading(false);
        onLoad?.();
      }}
    />
  );
};
