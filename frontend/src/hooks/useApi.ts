import { useState, useEffect } from 'react';
import { api } from '../services/api';

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useApi<T>(endpoint: string): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let result: T;
      
      switch (endpoint) {
        case '/home/':
          result = await api.getHome() as T;
          break;
        case '/plants/':
          result = await api.getPlants() as T;
          break;
        case '/shops/':
          result = await api.getShops() as T;
          break;
        case '/stats/top/':
          result = await api.getTopStats() as T;
          break;
        default:
          // For dynamic endpoints like plant details
          if (endpoint.startsWith('/plants/') && endpoint !== '/plants/') {
            const id = parseInt(endpoint.split('/')[2]);
            result = await api.getPlantDetail(id) as T;
          } else {
            throw new Error(`Unknown endpoint: ${endpoint}`);
          }
      }
      
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}
