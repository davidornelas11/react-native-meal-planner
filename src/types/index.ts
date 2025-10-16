// Authentication Types
export interface User {
  id: number;
  username: string;
  email: string;
  profile: UserProfile;
}

export interface UserProfile {
  preferences: string[];
  dietary_restrictions: string[];
  weekly_budget: string;
  location: string;
  meal_plan: MealPlan | null;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

// Meal Planning Types
export interface MealPlan {
  week_of: string;
  total_budget: number;
  meals: DailyMeals[];
  shopping_list: ShoppingListItem[];
  nutritional_summary: NutritionalSummary;
}

export interface DailyMeals {
  day: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
}

export interface Meal {
  name: string;
  ingredients: string[];
  prep_time: string;
  cost: number;
  instructions?: string;
  nutritional_info?: NutritionalInfo;
}

export interface ShoppingListItem {
  item: string;
  quantity: string;
  estimated_cost: number;
  category?: string;
  purchased?: boolean;
}

export interface NutritionalSummary {
  daily_avg_calories: number;
  daily_avg_protein: number;
  daily_avg_carbs: number;
  daily_avg_fat: number;
}

export interface NutritionalInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sodium?: number;
}

// History Types
export interface MealPlanHistory {
  id: number;
  week_start_date: string;
  week_end_date: string;
  year: number;
  month: number;
  week_number: number;
  total_budget: number;
  meal_count: number;
  shopping_list_items: number;
  was_completed: boolean;
  user_rating: number | null;
  notes: string;
  created_at: string;
  archived_at: string;
  meal_plan_data: MealPlan;
}

export interface HistoryFilters {
  year?: number;
  month?: number;
  completed?: boolean;
  rating?: number;
}

// UI State Types
export interface LoadingState {
  isLoading: boolean;
  message?: string;
  progress?: number;
}

export interface ErrorState {
  hasError: boolean;
  message?: string;
  code?: string;
}

// Navigation Types
export type RootStackParamList = {
  AuthStack: undefined;
  MainApp: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  EmailVerification: { email: string };
  EmailVerificationPending: { email: string };
};

export type MainTabParamList = {
  Home: undefined;
  MealPlans: undefined;
  History: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  Dashboard: undefined;
  GenerateMealPlan: undefined;
  MealPlanLoading: undefined;
};

export type MealPlanStackParamList = {
  CurrentMealPlan: undefined;
  DailyMealDetail: { day: string; mealType: 'breakfast' | 'lunch' | 'dinner' };
  ShoppingList: undefined;
  NutritionalOverview: undefined;
};

export type HistoryStackParamList = {
  HistoryList: undefined;
  HistoricalMealPlanDetail: { planId: number };
  RateAndReview: { planId: number };
  HistoryAnalytics: undefined;
};

export type ProfileStackParamList = {
  ProfileOverview: undefined;
  EditProfile: undefined;
  BudgetSettings: undefined;
  AppSettings: undefined;
  About: undefined;
};

// Settings Types
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  notifications: {
    mealPlanReminders: boolean;
    shoppingReminders: boolean;
    reviewReminders: boolean;
  };
  biometricAuth: boolean;
  language: string;
}

// API Response Types
export interface ApiResponse<T> {
  user: {
    id: number;
    username: string;
    email: string;
    profile: UserProfile;
  };
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Form Types
export interface PreferenceFormData {
  preferences: string[];
  dietary_restrictions: string[];
  cuisine_types: string[];
  cooking_time: 'quick' | 'normal' | 'elaborate';
  servings: number;
}

export interface RatingFormData {
  rating: number;
  notes: string;
  photos?: string[];
}

// Chart Data Types
export interface ChartData {
  labels: string[];
  datasets: {
    data: number[];
    color?: (opacity: number) => string;
    strokeWidth?: number;
  }[];
}

// Preferences Constants
export const DIETARY_RESTRICTIONS = [
  'no_nuts',
  'no_dairy',
  'vegetarian',
  'vegan',
  'gluten_free',
  'keto',
  'paleo',
  'low_carb',
  'low_fat',
  'diabetic_friendly'
] as const;

export const CUISINE_TYPES = [
  'american',
  'italian',
  'mexican',
  'asian',
  'mediterranean',
  'indian',
  'french',
  'greek',
  'thai',
  'japanese'
] as const;

export const MEAL_PREFERENCES = [
  'quick_meals',
  'healthy',
  'budget_friendly',
  'family_friendly',
  'gourmet',
  'comfort_food',
  'seasonal',
  'local_ingredients'
] as const;

export type DietaryRestriction = typeof DIETARY_RESTRICTIONS[number];
export type CuisineType = typeof CUISINE_TYPES[number];
export type MealPreference = typeof MEAL_PREFERENCES[number]; 