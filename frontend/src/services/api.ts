import { clearImageCache } from '../utils/imageUtils';
import {
  HomeResponse,
  PlantListResponse,
  PlantDetailResponse,
  OrderCreate,
  OrderCreateResponse,
  OrderListResponse,
  ShopResponse,
} from '../types/api';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api/v1';

console.log('API_BASE:', API_BASE); // Debug log

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  
  console.log('Fetching:', url); // Debug log
  
  try {
    // Add timeout to prevent hanging requests
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      signal: controller.signal,
      ...options,
    });

    clearTimeout(timeoutId);
    console.log('Response status:', response.status); // Debug log

    if (!response.ok) {
      const errorText = await response.text().catch(() => response.statusText);
      console.error('API Error Response:', errorText); // Debug log
      throw new ApiError(response.status, `API Error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    console.log('API Response:', data); // Debug log
    return data;
  } catch (error) {
    console.error('Fetch Error:', error); // Debug log
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(0, 'Request timeout: Server response too slow');
    }
    throw new ApiError(0, `Network Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// New ApiService class
class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
      console.log(`🌐 API Request: ${url}`);
      
      // Get auth token from localStorage
      const token = localStorage.getItem('auth_token');
      
      console.log('🔑 Auth token:', token ? 'Present' : 'Missing');
      
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text().catch(() => response.statusText);
        console.error(`❌ API Error (${response.status}): ${errorText}`);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log(`✅ API Response: ${url}`, data);
      return data;
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout - server response too slow');
        }
        throw new Error(`Network error: ${error.message}`);
      }
      
      throw new Error('Unknown network error occurred');
    }
  }

  // GET request
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint);
  }

  // POST request
  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }

  // Clear image cache when data is updated
  clearCache() {
    clearImageCache();
    console.log('🔄 Cache cleared due to data update');
  }
}

export const apiService = new ApiService();

// Legacy API exports for backward compatibility
export const api = {
  // Home
  getHome: (): Promise<HomeResponse> => 
    fetchApi<HomeResponse>('/home'),

  // Plants
  getPlants: (params?: {
    search?: string;
    category?: number;
    is_trending?: boolean;
    page?: number;
    size?: number;
    sort?: string;
  }): Promise<PlantListResponse> => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    return fetchApi<PlantListResponse>(`/plants/?${searchParams.toString()}`);
  },

  getPlantDetail: (id: number): Promise<PlantDetailResponse> =>
    fetchApi<PlantDetailResponse>(`/plants/${id}/`),

  // Orders
  createOrder: (orderData: OrderCreate): Promise<OrderCreateResponse> =>
    fetchApi<OrderCreateResponse>('/orders/', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),

  getOrders: (params?: {
    user_id?: number;
    phone?: string;
    page?: number;
    size?: number;
  }): Promise<OrderListResponse> => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    return fetchApi<OrderListResponse>(`/orders/?${searchParams.toString()}`);
  },

  getUserOrders: (userId: number, params?: {
    page?: number;
    size?: number;
  }): Promise<OrderListResponse> => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    return fetchApi<OrderListResponse>(`/users/${userId}/orders/?${searchParams.toString()}`);
  },

  // Shops
  getShops: (): Promise<ShopResponse[]> =>
    fetchApi<ShopResponse[]>('/shops/'),

  // Stats
  getTopStats: (): Promise<{ key: string; label: string; value: number }[]> =>
    fetchApi<{ key: string; label: string; value: number }[]>('/stats/top/'),
};


