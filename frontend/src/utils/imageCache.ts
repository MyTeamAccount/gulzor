interface CachedImage {
  url: string;
  timestamp: number;
  data: string; // base64 encoded image
}

class ImageCache {
  private cache = new Map<string, CachedImage>();
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
  private readonly MAX_CACHE_SIZE = 50; // Maximum number of cached images

  async getImage(url: string): Promise<string> {
    const cacheKey = this.getCacheKey(url);
    const cached = this.cache.get(cacheKey);

    // Check if cached and not expired
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    // For external URLs, return URL directly (don't cache to avoid CORS)
    if (this.isExternalUrl(url)) {
      console.log('External URL detected, skipping cache:', url);
      return url;
    }

    // Fetch and cache new image (only for local URLs)
    try {
      const response = await fetch(url, {
        mode: 'cors',
        credentials: 'omit'
      });
      
      if (!response.ok) {
        console.warn('Image fetch failed, returning URL directly:', url);
        return url;
      }
      
      const blob = await response.blob();
      const base64 = await this.blobToBase64(blob);
      
      // Cache the image
      this.setCache(cacheKey, {
        url,
        timestamp: Date.now(),
        data: base64
      });

      return base64;
    } catch (error) {
      console.warn('Failed to cache image, returning URL directly:', url, error);
      return url; // Fallback to original URL
    }
  }

  private isExternalUrl(url: string): boolean {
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

  private getCacheKey(url: string): string {
    // Remove cache busting parameters for consistent caching
    return url.split('?')[0];
  }

  private async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  private setCache(key: string, data: CachedImage) {
    // Remove oldest items if cache is full
    if (this.cache.size >= this.MAX_CACHE_SIZE) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    
    this.cache.set(key, data);
  }

  // Clear cache when database is updated
  clearCache() {
    this.cache.clear();
    console.log('Image cache cleared');
  }

  // Get cache stats
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.MAX_CACHE_SIZE,
      keys: Array.from(this.cache.keys())
    };
  }
}

export const imageCache = new ImageCache();
