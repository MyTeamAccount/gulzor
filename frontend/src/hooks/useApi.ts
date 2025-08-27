import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { api } from '../services/api';

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  clearCache: () => void;
}

export function useApi<T>(endpoint: string): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log(`🔄 Fetching data from: ${endpoint}`);
      
      let result: T;
      
      // Use legacy API methods for specific endpoints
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
            // Use new apiService for other endpoints
            result = await apiService.get<T>(endpoint);
          }
      }
      
      setData(result);
      console.log(`✅ Data fetched successfully: ${endpoint}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      console.error(`❌ Error fetching data from ${endpoint}:`, errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const refetch = () => {
    fetchData();
  };

  const clearCache = () => {
    apiService.clearCache();
    refetch(); // Refetch data after clearing cache
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  return { data, loading, error, refetch, clearCache };
}
