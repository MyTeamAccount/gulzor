import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { authService } from '../services/authService';
import { AuthState, PhoneLogin, UserProfile } from '../types/auth';

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

// Action types
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOGIN_SUCCESS'; payload: { user: UserProfile; token: string } }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: UserProfile };

// Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      };
    default:
      return state;
  }
};

// Context
interface AuthContextType extends AuthState {
  login: (phoneData: PhoneLogin) => Promise<void>;
  logout: () => void;
  updateUser: (user: UserProfile) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authService.getToken();
        const user = authService.getUser();

        if (token && user) {
          // Verify token by getting profile
          try {
            const profile = await authService.getProfile();
            dispatch({
              type: 'LOGIN_SUCCESS',
              payload: { user: profile, token }
            });
          } catch (error) {
            console.error('Token verification failed:', error);
            // Token is invalid, clear auth
            authService.clearAuth();
            dispatch({ type: 'LOGOUT' });
          }
        } else {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    initializeAuth();
  }, []);

  // Login function
  const login = async (phoneData: PhoneLogin) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      console.log('Starting login process - clearing old auth data');
      
      // Force clear ALL existing auth data before new login
      authService.clearAuth();
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      sessionStorage.clear();
      
      console.log('Old auth data cleared, making login request');
      
      const response = await authService.login(phoneData);
      
      const user: UserProfile = {
        id: response.user_id,
        name: response.user_name,
        phone: response.user_phone,
        email: phoneData.email,
        address: phoneData.address,
      };

      // Save to localStorage
      authService.saveToken(response.access_token);
      authService.saveUser(user);

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user, token: response.access_token }
      });
      
      console.log(`Successfully logged in as: ${user.name} (${user.phone}) - User ID: ${user.id}`);
      console.log(`New token: ${response.access_token.substring(0, 50)}...`);
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  };

  // Logout function
  const logout = () => {
    console.log('Logging out - clearing all auth data');
    authService.clearAuth();
    dispatch({ type: 'LOGOUT' });
    
    // Force clear any remaining data
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    
    // Clear any other potential auth-related data
    sessionStorage.clear();
    
    console.log('Logout completed - all auth data cleared');
  };

  // Update user function
  const updateUser = (user: UserProfile) => {
    authService.saveUser(user);
    dispatch({ type: 'UPDATE_USER', payload: user });
  };

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
