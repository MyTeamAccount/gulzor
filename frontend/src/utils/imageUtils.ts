import { imageCache } from './imageCache';
import { fileService } from '../services/fileService';

export function getImageUrl(url: string | null | undefined): string {
  if (!url) {
    return '/placeholder-plant.jpg';
  }

  // For placeholder images, return directly
  if (url.includes('placeholder-plant.jpg') || url.includes('placeholder-shop.jpg')) {
    return url;
  }

  // For local uploaded images (just filename), use file service URL
  if (isLocalUploadedImage(url)) {
    return fileService.getFileUrl(url);
  }

  // For external URLs, add cache busting
  if (isExternalUrl(url)) {
    const separator = url.includes('?') ? '&' : '?';
    const timestamp = Date.now();
    return `${url}${separator}t=${timestamp}`;
  }

  // For other cases, return as is
  return url;
}

export async function getCachedImageUrl(url: string | null | undefined): Promise<string> {
  if (!url) {
    return '/placeholder-plant.jpg';
  }

  // For placeholder images, return directly
  if (url.includes('placeholder-plant.jpg') || url.includes('placeholder-shop.jpg')) {
    return url;
  } 

  // For local uploaded images (just filename), use file service URL
  if (isLocalUploadedImage(url)) {
    return fileService.getFileUrl(url);
  }

  // For external URLs, return URL directly to avoid CORS issues
  if (isExternalUrl(url)) {
    return getImageUrl(url);
  }

  try {
    // Use cache for other local images
    return await imageCache.getImage(url);
  } catch (error) {
    console.warn('Failed to get cached image:', url, error);
    return getImageUrl(url); // Fallback to original method
  }
}

export function getOptimizedImageUrl(url: string | null | undefined, width: number = 400): string {
  if (!url) {
    return '/placeholder-plant.jpg';
  }

  if (url.includes('unsplash.com')) {
    const baseUrl = url.split('?')[0];
    const timestamp = Date.now();
    return `${baseUrl}?w=${width}&t=${timestamp}`;
  }

  return getImageUrl(url);
}

// Helper function to check if image is local uploaded (just filename)
function isLocalUploadedImage(url: string): boolean {
  // Check if it's just a filename (no http/https, no slashes except for extension)
  // Examples: "abc123.jpg", "def456.png", "ghi789.webp"
  const filenamePattern = /^[a-zA-Z0-9\-_]+\.(jpg|jpeg|png|webp|gif)$/i;
  return filenamePattern.test(url);
}

// Helper function to check if image is external URL
function isExternalUrl(url: string): boolean {
  try {
    // Check if it starts with http/https
    if (url.startsWith('http://') || url.startsWith('https://')) {
      const currentOrigin = window.location.origin;
      const imageUrl = new URL(url, currentOrigin);
      
      // If it's from a different domain, consider it external
      return imageUrl.origin !== currentOrigin && 
             !imageUrl.hostname.includes('localhost') && 
             !imageUrl.hostname.includes('127.0.0.1') &&
             !imageUrl.hostname.includes('10.12.0.130');
    }
    return false;
  } catch {
    // If URL parsing fails, assume it's not external
    return false;
  }
}

// Export cache functions for manual control
export const clearImageCache = () => imageCache.clearCache();
export const getImageCacheStats = () => imageCache.getStats();
