export interface TrendingPlantResponse {
  id: number;
  name: string;
  cover_image: string;
}

export interface CarouselPlantResponse {
  id: number;
  name: string;
  price: number;
  discount_percent: number;
  cover_image: string;
  is_trending: boolean;
}

export interface TopStatResponse {
  key: string;
  label: string;
  value: number;
}

export interface ShopResponse {
  id: number;
  name: string;
  location_text: string;
  lat?: number;
  lng?: number;
  cover_image?: string;
}

export interface HomeResponse {
  trending: TrendingPlantResponse[];
  carousel: CarouselPlantResponse[];
  top_stats: TopStatResponse[];
  shops: ShopResponse[];
}

export interface PlantResponse {
  id: number;
  name: string;
  slug: string;
  cover_image?: string;
  price: number;
  discount_percent: number;
  is_trending: boolean;
}

export interface PlantImageResponse {
  id: number;
  url: string;
  order_index: number;
}

export interface CategoryResponse {
  id: number;
  name: string;
  slug: string;
}

export interface PlantDetailResponse {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  discount_percent: number;
  is_trending: boolean;
  category_id?: number;
  category?: CategoryResponse;
  images: PlantImageResponse[];
  created_at: string;
  updated_at: string;
}

export interface PlantListResponse {
  content: PlantResponse[];
  pageable: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}

export interface OrderItemCreate {
  plant_id: number;
  quantity: number;
}

export interface UserInfo {
  name: string;
  phone: string;
  address?: string;
}

export interface OrderCreate {
  user: UserInfo;
  items: OrderItemCreate[];
}

export interface PlantInfo {
  id: number;
  name: string;
  cover_image?: string;
}

export interface UserResponse {
  id: number;
  name: string;
  phone: string;
  address?: string;
}

export interface OrderItemResponse {
  id: number;
  plant_id: number;
  plant?: PlantInfo;
  unit_price: number;
  quantity: number;
  discount_percent: number;
}

export interface OrderResponse {
  id: number;
  user_id?: number;
  user?: UserResponse;
  total_amount: number;
  discount_amount: number;
  delivery_fee: number;
  status: string;
  created_at: string;
  delivery_free: boolean;
  applied_discount: boolean;
  items: OrderItemResponse[];
}

export interface OrderListResponse {
  content: OrderResponse[];
  pageable: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}

export interface OrderCreateResponse {
  order_id: number;
  status: string;
  applied_discount: boolean;
  delivery_free: boolean;
  message: string;
}
