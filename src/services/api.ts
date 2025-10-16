import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { 
  User, 
  AuthTokens, 
  LoginCredentials, 
  RegisterData, 
  MealPlan, 
  MealPlanHistory, 
  HistoryFilters,
  ApiResponse,
  PaginatedResponse,
  RatingFormData,
  UserProfile
} from '../types';
import { API_CONFIG, STORAGE_KEYS, ERROR_MESSAGES } from '../constants';

class APIService {
  private api: AxiosInstance;
  private refreshPromise: Promise<string> | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      async (config) => {
        const tokens = await this.getStoredTokens();
        if (tokens?.access_token) {
          config.headers.Authorization = `Bearer ${tokens.access_token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await this.refreshAccessToken();
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return this.api(originalRequest);
          } catch (refreshError) {
            await this.clearStoredTokens();
            throw refreshError;
          }
        }

        return Promise.reject(this.handleError(error));
      }
    );
  }

  private handleError(error: any): Error {
    if (!error.response) {
      return new Error(ERROR_MESSAGES.NETWORK);
    }

    const { status, data } = error.response;

    switch (status) {
      case 401:
        return new Error(ERROR_MESSAGES.UNAUTHORIZED);
      case 400:
        if (data?.errors) {
          const errorMessages = Object.values(data.errors).flat().join(', ');
          return new Error(errorMessages);
        }
        return new Error(data?.message || ERROR_MESSAGES.VALIDATION_FAILED);
      case 500:
        return new Error(ERROR_MESSAGES.SERVER_ERROR);
      default:
        return new Error(data?.message || ERROR_MESSAGES.GENERIC);
    }
  }

  private async getStoredTokens(): Promise<AuthTokens | null> {
    try {
      const tokens = await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKENS);
      return tokens ? JSON.parse(tokens) : null;
    } catch {
      return null;
    }
  }

  private async storeTokens(tokens: AuthTokens): Promise<void> {
    await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKENS, JSON.stringify(tokens));
  }

  private async clearStoredTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKENS);
  }

  private async refreshAccessToken(): Promise<string> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.performTokenRefresh();
    
    try {
      const newToken = await this.refreshPromise;
      return newToken;
    } finally {
      this.refreshPromise = null;
    }
  }

  private async performTokenRefresh(): Promise<string> {
    const tokens = await this.getStoredTokens();
    if (!tokens?.refresh_token) {
      throw new Error(ERROR_MESSAGES.UNAUTHORIZED);
    }

    const response = await axios.post(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REFRESH}`,
      { refresh: tokens.refresh_token }
    );

    const newTokens: AuthTokens = {
      access_token: response.data.access,
      refresh_token: response.data.refresh || tokens.refresh_token,
    };

    await this.storeTokens(newTokens);
    return newTokens.access_token;
  }

  // Authentication Methods
  async register(userData: RegisterData): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    const response: AxiosResponse<ApiResponse<{ user: User; tokens: AuthTokens }>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.AUTH.REGISTER, userData);
    
    if (response.data.success && response.data.data?.tokens) {
      await this.storeTokens(response.data.data.tokens);
    }
    
    return response.data;
  }

  async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; tokens: AuthTokens }>> {
    const response: AxiosResponse<ApiResponse<{ user: User; tokens: AuthTokens }>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.AUTH.LOGIN, credentials);
    
    if (response.data.success && response.data.data?.tokens) {
      await this.storeTokens(response.data.data.tokens);
    }
    
    return response.data;
  }

  async logout(): Promise<ApiResponse<null>> {
    const response: AxiosResponse<ApiResponse<null>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT);
    
    await this.clearStoredTokens();
    return response.data;
  }

  async verifyEmail(token: string): Promise<ApiResponse<{ message: string }>> {
    const response: AxiosResponse<ApiResponse<{ message: string }>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.AUTH.VERIFY_EMAIL, { token });
    
    return response.data;
  }

  async resendVerificationEmail(): Promise<ApiResponse<{ message: string }>> {
    const response: AxiosResponse<ApiResponse<{ message: string }>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.AUTH.RESEND_VERIFICATION);
    
    return response.data;
  }

  async checkEmailVerificationStatus(): Promise<ApiResponse<{ is_verified: boolean }>> {
    const response: AxiosResponse<ApiResponse<{ is_verified: boolean }>> = 
      await this.api.get(API_CONFIG.ENDPOINTS.MEAL_PLAN.EMAIL_VERIFICATION_STATUS);
    
    return response.data;
  }

  // Profile Methods
  async getProfile(): Promise<ApiResponse<User>> {
    const response: AxiosResponse<ApiResponse<User>> = 
      await this.api.get(API_CONFIG.ENDPOINTS.PROFILE.GET);
    
    return response.data;
  }

  async updateProfile(profileData: Partial<UserProfile>): Promise<ApiResponse<User>> {
    const response: AxiosResponse<ApiResponse<User>> = 
      await this.api.put(API_CONFIG.ENDPOINTS.PROFILE.UPDATE, profileData);
    
    return response.data;
  }

  async updateLocation(location: string): Promise<ApiResponse<{ message: string }>> {
    const response: AxiosResponse<ApiResponse<{ message: string }>> = 
      await this.api.put(API_CONFIG.ENDPOINTS.PROFILE.LOCATION, { location });
    
    return response.data;
  }

  // Meal Planning Methods
  async generateMealPlan(profileId: number): Promise<ApiResponse<MealPlan>> {
    const response: AxiosResponse<ApiResponse<MealPlan>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.MEAL_PLAN.GENERATE(profileId));
    
    return response.data;
  }

  async getCurrentMealPlan(): Promise<ApiResponse<MealPlan | null>> {
    const response: AxiosResponse<ApiResponse<MealPlan | null>> = 
      await this.api.get(API_CONFIG.ENDPOINTS.MEAL_PLAN.CURRENT);
    
    return response.data;
  }

  async archiveCurrentMealPlan(): Promise<ApiResponse<{ message: string }>> {
    const response: AxiosResponse<ApiResponse<{ message: string }>> = 
      await this.api.post(API_CONFIG.ENDPOINTS.MEAL_PLAN.ARCHIVE);
    
    return response.data;
  }

  // History Methods
  async getMealPlanHistory(filters?: HistoryFilters): Promise<ApiResponse<PaginatedResponse<MealPlanHistory>>> {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          params.append(key, value.toString());
        }
      });
    }

    const response: AxiosResponse<ApiResponse<PaginatedResponse<MealPlanHistory>>> = 
      await this.api.get(`${API_CONFIG.ENDPOINTS.HISTORY.LIST}?${params.toString()}`);
    
    return response.data;
  }

  async getHistoricalMealPlan(id: number): Promise<ApiResponse<MealPlanHistory>> {
    const response: AxiosResponse<ApiResponse<MealPlanHistory>> = 
      await this.api.get(API_CONFIG.ENDPOINTS.HISTORY.DETAIL(id));
    
    return response.data;
  }

  async rateMealPlan(id: number, ratingData: RatingFormData): Promise<ApiResponse<MealPlanHistory>> {
    const response: AxiosResponse<ApiResponse<MealPlanHistory>> = 
      await this.api.put(API_CONFIG.ENDPOINTS.HISTORY.UPDATE(id), {
        user_rating: ratingData.rating,
        notes: ratingData.notes,
      });
    
    return response.data;
  }

  // Utility Methods
  async isAuthenticated(): Promise<boolean> {
    const tokens = await this.getStoredTokens();
    return !!tokens?.access_token;
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await this.getProfile();
      return response.success ? response.data || null : null;
    } catch {
      return null;
    }
  }

  // Health Check
  async healthCheck(): Promise<boolean> {
    try {
      await axios.get(`${API_CONFIG.BASE_URL}/health/`, { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

// Export singleton instance
export const apiService = new APIService();
export default apiService; 