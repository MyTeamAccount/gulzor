export interface PhoneLogin {
  phone: string;
  name?: string;
  email?: string;
  address?: string;
}

export interface TokenResponse {
  access_token: string;
  user_id: number;
  user_name: string;
  user_phone: string;
}

export interface UserProfile {
  id: number;
  name: string;
  phone: string;
  email?: string;
  address?: string;
}

export interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
