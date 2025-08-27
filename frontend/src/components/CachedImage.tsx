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
        const cachedUrl = await getCachedImageUrl(src);
        setImageSrc(cachedUrl);
        setIsLoading(false);
        onLoad?.();
      } catch (error) {
        console.warn('Failed to load cached image:', src, error);
        // For external URLs, try direct URL
        setImageSrc(src);
        setIsLoading(false);
        onLoad?.();
      }
    };

    loadImage();
  }, [src, fallbackSrc, onLoad, onError]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={`${className} ${isLoading ? 'opacity-50' : 'opacity-100'} transition-opacity duration-300`}
      loading={loading}
      onError={() => {
        if (!hasError) {
          console.warn('Image failed to load, using fallback:', src);
          setImageSrc(fallbackSrc);
          setHasError(true);
          onError?.();
        }
      }}
      onLoad={() => {
        setIsLoading(false);
        onLoad?.();
      }}
    />
  );
};
