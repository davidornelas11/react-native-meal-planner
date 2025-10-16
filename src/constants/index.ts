// API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__ ? 'http://192.168.0.5:8000' : 'https://your-production-api.com',
  ENDPOINTS: {
    AUTH: {
      REGISTER: '/auth/register/',
      LOGIN: '/auth/login/',
      LOGOUT: '/auth/logout/',
      VERIFY_EMAIL: '/auth/verify-email/',
      RESEND_VERIFICATION: '/auth/resend-verification/',
      REFRESH: '/auth/refresh/',
    },
    PROFILE: {
      GET: '/auth/profile/',
      UPDATE: '/auth/profile/update/',
      LOCATION: '/auth/profile/location/',
    },
    MEAL_PLAN: {
      GENERATE: (profileId: number) => `/api/profiles/${profileId}/trigger-meal-plan/`,
      CURRENT: '/api/meal-plan/',
      EMAIL_VERIFICATION_STATUS: '/api/email-verification-status/',
      ARCHIVE: '/api/meal-plan/archive/',
    },
    HISTORY: {
      LIST: '/api/meal-plan/history/',
      DETAIL: (id: number) => `/api/meal-plan/history/${id}/`,
      UPDATE: (id: number) => `/api/meal-plan/history/${id}/update/`,
    },
  },
};

// Colors - Food-friendly palette
export const COLORS = {
  primary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  secondary: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
  },
  accent: {
    50: '#fef3c7',
    100: '#fde68a',
    200: '#fcd34d',
    300: '#fbbf24',
    400: '#f59e0b',
    500: '#d97706',
    600: '#b45309',
    700: '#92400e',
    800: '#78350f',
    900: '#451a03',
  },
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  info: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
};

// Typography
export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
};

// Spacing (8px grid system)
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

// Border Radius
export const BORDER_RADIUS = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

// Shadows
export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 8,
  },
};

// Screen Dimensions
export const SCREEN = {
  WIDTH: 375, // Base iPhone width for scaling
  HEIGHT: 812, // Base iPhone height for scaling
};

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// App Configuration
export const APP_CONFIG = {
  NAME: 'Meal Planner',
  VERSION: '1.0.0',
  PRIVACY_POLICY_URL: 'https://yourapp.com/privacy',
  TERMS_OF_SERVICE_URL: 'https://yourapp.com/terms',
  SUPPORT_EMAIL: 'support@yourapp.com',
  RATING_THRESHOLD: 4, // Show rating prompt if user rates >= 4
  MAX_RETRY_ATTEMPTS: 3,
  TOKEN_REFRESH_THRESHOLD: 300, // Refresh token 5 minutes before expiry
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKENS: 'auth_tokens',
  USER_PREFERENCES: 'user_preferences',
  APP_SETTINGS: 'app_settings',
  CACHED_MEAL_PLANS: 'cached_meal_plans',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  LAST_SYNC: 'last_sync',
};

// Notification Categories
export const NOTIFICATION_CATEGORIES = {
  MEAL_PLAN_REMINDER: 'meal_plan_reminder',
  SHOPPING_REMINDER: 'shopping_reminder',
  REVIEW_REMINDER: 'review_reminder',
  WEEKLY_SUMMARY: 'weekly_summary',
};

// Shopping List Categories
export const SHOPPING_CATEGORIES = [
  'Produce',
  'Meat & Seafood',
  'Dairy & Eggs',
  'Pantry',
  'Frozen',
  'Bakery',
  'Snacks',
  'Beverages',
  'Health & Beauty',
  'Other',
];

// Meal Types
export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner'] as const;

// Days of the Week
export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

// Rating System
export const RATING = {
  MIN: 1,
  MAX: 5,
  DEFAULT: 3,
};

// Form Validation
export const VALIDATION = {
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 30,
    PATTERN: /^[a-zA-Z0-9_]+$/,
  },
  PASSWORD: {
    MIN_LENGTH: 8,
    PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  },
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  BUDGET: {
    MIN: 20,
    MAX: 500,
  },
  SERVINGS: {
    MIN: 1,
    MAX: 8,
  },
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please log in again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_FAILED: 'Please check your input and try again.',
  EMAIL_NOT_VERIFIED: 'Please verify your email before continuing.',
  MEAL_PLAN_GENERATION_FAILED: 'Failed to generate meal plan. Please try again.',
  GENERIC: 'Something went wrong. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  REGISTRATION: 'Registration successful! Please check your email for verification.',
  LOGIN: 'Welcome back!',
  EMAIL_VERIFIED: 'Email verified successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  MEAL_PLAN_GENERATED: 'Meal plan generated successfully!',
  MEAL_PLAN_ARCHIVED: 'Meal plan archived successfully!',
  RATING_SUBMITTED: 'Thank you for your feedback!',
};

// Theme Configuration
export const THEME = {
  light: {
    colors: {
      primary: COLORS.primary[600],
      secondary: COLORS.secondary[500],
      background: COLORS.neutral[50],
      surface: '#ffffff',
      text: COLORS.neutral[900],
      textSecondary: COLORS.neutral[600],
      border: COLORS.neutral[200],
      error: COLORS.error[500],
      success: COLORS.success[500],
      warning: COLORS.warning[500],
      info: COLORS.info[500],
    },
  },
  dark: {
    colors: {
      primary: COLORS.primary[400],
      secondary: COLORS.secondary[400],
      background: COLORS.neutral[900],
      surface: COLORS.neutral[800],
      text: COLORS.neutral[50],
      textSecondary: COLORS.neutral[400],
      border: COLORS.neutral[700],
      error: COLORS.error[400],
      success: COLORS.success[400],
      warning: COLORS.warning[400],
      info: COLORS.info[400],
    },
  },
}; 