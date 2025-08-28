import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

interface UseApiOptions {
  headers?: Record<string, string>;
}

export function useApi<T>(
  url: string, 
  options: UseApiOptions = {}
): {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  clearCache: () => void;
} {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Use apiService for better error handling
      const response = await apiService.get<T>(url);
      setData(response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      console.error('API Error in useApi:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const clearCache = () => {
    // Clear any cached data if needed
    setData(null);
    setError(null);
    apiService.clearCache();
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, loading, error, refetch: fetchData, clearCache };
}
