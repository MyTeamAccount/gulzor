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

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => response.statusText);
    throw new ApiError(response.status, `API Error: ${errorText}`);
  }

  return response.json();
}

export const api = {
  // Home
  getHome: (): Promise<HomeResponse> => 
    fetchApi<HomeResponse>('/home/'),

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


