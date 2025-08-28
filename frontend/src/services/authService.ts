import { apiService } from './api';
import { PhoneLogin, TokenResponse, UserProfile } from '../types/auth';

export const authService = {
  // Login or auto-register user by phone
  async login(phoneData: PhoneLogin): Promise<TokenResponse> {
    const response = await apiService.post<TokenResponse>('/auth/login', phoneData);
    return response;
  },

  // Get user profile
  async getProfile(): Promise<UserProfile> {
    const response = await apiService.get<UserProfile>('/auth/profile');
    return response;
  },

  // Refresh token
  async refreshToken(): Promise<TokenResponse> {
    const response = await apiService.post<TokenResponse>('/auth/refresh', {});
    return response;
  },

  // Save token to localStorage
  saveToken(token: string): void {
    localStorage.setItem('auth_token', token);
  },

  // Get token from localStorage
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  },

  // Remove token from localStorage
  removeToken(): void {
    localStorage.removeItem('auth_token');
  },

  // Save user to localStorage
  saveUser(user: UserProfile): void {
    localStorage.setItem('auth_user', JSON.stringify(user));
  },

  // Get user from localStorage
  getUser(): UserProfile | null {
    const userStr = localStorage.getItem('auth_user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Remove user from localStorage
  removeUser(): void {
    localStorage.removeItem('auth_user');
  },

  // Clear all auth data
  clearAuth(): void {
    this.removeToken();
    this.removeUser();
  }
};
