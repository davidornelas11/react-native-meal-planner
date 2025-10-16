import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { subscribeWithSelector } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User, MealPlan, MealPlanHistory, PreferenceFormData } from "../types";
import { STORAGE_KEYS } from "../constants";
import apiService from "../services/api";

// Auth Store Slice
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  emailVerificationPending: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setEmailVerificationPending: (pending: boolean) => void;
  login: (username: string, password: string) => Promise<boolean>;
  register: (userData: {
    username: string;
    email: string;
    password: string;
  }) => Promise<boolean>;
  logout: () => Promise<void>;
  verifyEmail: (token: string) => Promise<boolean>;
  resendVerification: () => Promise<boolean>;
  checkAuthStatus: () => Promise<void>;
}

// Meal Plan Store Slice
interface MealPlanState {
  currentMealPlan: MealPlan | null;
  isGenerating: boolean;
  generationProgress: number;
  lastGenerated: string | null;
  error: string | null;

  // Actions
  setCurrentMealPlan: (mealPlan: MealPlan | null) => void;
  setGenerating: (generating: boolean) => void;
  setGenerationProgress: (progress: number) => void;
  setError: (error: string | null) => void;
  generateMealPlan: (profileId: number) => Promise<boolean>;
  getCurrentMealPlan: () => Promise<void>;
  archiveMealPlan: () => Promise<boolean>;
}

// History Store Slice
interface HistoryState {
  history: MealPlanHistory[];
  isLoading: boolean;
  hasMore: boolean;
  currentPage: number;
  filters: {
    year?: number;
    month?: number;
    completed?: boolean;
    rating?: number;
  };
  error: string | null;

  // Actions
  setHistory: (history: MealPlanHistory[]) => void;
  addHistory: (history: MealPlanHistory[]) => void;
  setLoading: (loading: boolean) => void;
  setFilters: (filters: any) => void;
  setError: (error: string | null) => void;
  loadHistory: (refresh?: boolean) => Promise<void>;
  loadMoreHistory: () => Promise<void>;
  rateMealPlan: (id: number, rating: number, notes: string) => Promise<boolean>;
}

// Profile Store Slice
interface ProfileState {
  preferences: string[];
  dietaryRestrictions: string[];
  weeklyBudget: string;
  location: string;
  isLoading: boolean;
  error: string | null;

  // Actions
  setPreferences: (preferences: string[]) => void;
  setDietaryRestrictions: (restrictions: string[]) => void;
  setWeeklyBudget: (budget: string) => void;
  setLocation: (location: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateProfile: (data: Partial<PreferenceFormData>) => Promise<boolean>;
  loadProfile: () => Promise<void>;
}

// Settings Store Slice
interface SettingsState {
  theme: "light" | "dark" | "system";
  notifications: {
    mealPlanReminders: boolean;
    shoppingReminders: boolean;
    reviewReminders: boolean;
  };
  biometricAuth: boolean;
  language: string;

  // Actions
  setTheme: (theme: "light" | "dark" | "system") => void;
  setNotifications: (notifications: any) => void;
  setBiometricAuth: (enabled: boolean) => void;
  setLanguage: (language: string) => void;
  loadSettings: () => Promise<void>;
  saveSettings: () => Promise<void>;
}

// Combined Store Type
interface AppStore
  extends AuthState,
    MealPlanState,
    HistoryState,
    ProfileState,
    SettingsState {}

// Create the store
export const useStore = create<AppStore>()(
  subscribeWithSelector(
    immer((set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      emailVerificationPending: false,

      // Auth Actions
      setUser: (user) =>
        set((state) => {
          state.user = user;
        }),
      setAuthenticated: (authenticated) =>
        set((state) => {
          state.isAuthenticated = authenticated;
        }),
      setLoading: (loading) =>
        set((state) => {
          state.isLoading = loading;
        }),
      setError: (error) =>
        set((state) => {
          state.error = error;
        }),
      setEmailVerificationPending: (pending) =>
        set((state) => {
          state.emailVerificationPending = pending;
        }),

      login: async (username, password) => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
        });

        try {
          const response = await apiService.login({ username, password });

          if (response.success && response.data) {
            set((state) => {
              state.user = response.data!.user;
              state.isAuthenticated = true;
              state.isLoading = false;
            });
            return true;
          } else {
            set((state) => {
              state.error = response.message || "Login failed";
              state.isLoading = false;
            });
            return false;
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isLoading = false;
          });
          return false;
        }
      },

      register: async (userData) => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
        });

        try {
          const response = await apiService.register(userData);

          if (response.success && response.user) {
            set((state) => {
              state.user = response.user;
              state.isAuthenticated = true;
              state.emailVerificationPending = true;
              state.isLoading = false;
            });
            return true;
          } else {
            set((state) => {
              state.error = response.message || "Registration failed";
              state.isLoading = false;
            });
            return false;
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isLoading = false;
          });
          return false;
        }
      },

      logout: async () => {
        try {
          await apiService.logout();
        } catch (error) {
          console.log("Logout error:", error);
        }

        set((state) => {
          state.user = null;
          state.isAuthenticated = false;
          state.emailVerificationPending = false;
          state.currentMealPlan = null;
          state.history = [];
        });
      },

      verifyEmail: async (token) => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
        });

        try {
          const response = await apiService.verifyEmail(token);

          if (response.success) {
            set((state) => {
              state.emailVerificationPending = false;
              state.isLoading = false;
            });
            return true;
          } else {
            set((state) => {
              state.error = response.message || "Email verification failed";
              state.isLoading = false;
            });
            return false;
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isLoading = false;
          });
          return false;
        }
      },

      resendVerification: async () => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
        });

        try {
          const response = await apiService.resendVerificationEmail();

          set((state) => {
            state.isLoading = false;
          });

          return response.success;
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isLoading = false;
          });
          return false;
        }
      },

      checkAuthStatus: async () => {
        try {
          const isAuthenticated = await apiService.isAuthenticated();

          if (isAuthenticated) {
            const user = await apiService.getCurrentUser();
            if (user) {
              set((state) => {
                state.user = user;
                state.isAuthenticated = true;
              });

              // Check email verification status
              const verificationResponse =
                await apiService.checkEmailVerificationStatus();
              if (verificationResponse.success && verificationResponse.data) {
                set((state) => {
                  state.emailVerificationPending =
                    !verificationResponse.data!.is_verified;
                });
              }
            }
          }
        } catch (error) {
          console.log("Auth check error:", error);
        }
      },

      // Meal Plan State
      currentMealPlan: null,
      isGenerating: false,
      generationProgress: 0,
      lastGenerated: null,

      // Meal Plan Actions
      setCurrentMealPlan: (mealPlan) =>
        set((state) => {
          state.currentMealPlan = mealPlan;
        }),
      setGenerating: (generating) =>
        set((state) => {
          state.isGenerating = generating;
        }),
      setGenerationProgress: (progress) =>
        set((state) => {
          state.generationProgress = progress;
        }),

      generateMealPlan: async (profileId) => {
        set((state) => {
          state.isGenerating = true;
          state.generationProgress = 0;
          state.error = null;
        });

        try {
          // Simulate progress updates
          const progressInterval = setInterval(() => {
            set((state) => {
              if (state.generationProgress < 90) {
                state.generationProgress += 10;
              }
            });
          }, 500);

          const response = await apiService.generateMealPlan(profileId);

          clearInterval(progressInterval);

          if (response.success && response.data) {
            set((state) => {
              state.currentMealPlan = response.data!;
              state.isGenerating = false;
              state.generationProgress = 100;
              state.lastGenerated = new Date().toISOString();
            });
            return true;
          } else {
            set((state) => {
              state.error = response.message || "Meal plan generation failed";
              state.isGenerating = false;
              state.generationProgress = 0;
            });
            return false;
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isGenerating = false;
            state.generationProgress = 0;
          });
          return false;
        }
      },

      getCurrentMealPlan: async () => {
        try {
          const response = await apiService.getCurrentMealPlan();

          if (response.success) {
            set((state) => {
              state.currentMealPlan = response.data || null;
            });
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
          });
        }
      },

      archiveMealPlan: async () => {
        try {
          const response = await apiService.archiveCurrentMealPlan();

          if (response.success) {
            set((state) => {
              state.currentMealPlan = null;
            });
            return true;
          }
          return false;
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
          });
          return false;
        }
      },

      // History State
      history: [],
      hasMore: true,
      currentPage: 1,
      filters: {},

      // History Actions
      setHistory: (history) =>
        set((state) => {
          state.history = history;
        }),
      addHistory: (history) =>
        set((state) => {
          state.history.push(...history);
        }),
      setFilters: (filters) =>
        set((state) => {
          state.filters = { ...state.filters, ...filters };
        }),

      loadHistory: async (refresh = false) => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
          if (refresh) {
            state.currentPage = 1;
            state.hasMore = true;
          }
        });

        try {
          const response = await apiService.getMealPlanHistory(get().filters);

          if (response.success && response.data) {
            set((state) => {
              if (refresh) {
                state.history = response.data!.results;
              } else {
                state.history.push(...response.data!.results);
              }
              state.hasMore = !!response.data!.next;
              state.isLoading = false;
            });
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isLoading = false;
          });
        }
      },

      loadMoreHistory: async () => {
        if (get().isLoading || !get().hasMore) return;

        set((state) => {
          state.currentPage += 1;
        });

        await get().loadHistory();
      },

      rateMealPlan: async (id, rating, notes) => {
        try {
          const response = await apiService.rateMealPlan(id, { rating, notes });

          if (response.success && response.data) {
            set((state) => {
              const index = state.history.findIndex((h) => h.id === id);
              if (index !== -1) {
                state.history[index] = response.data!;
              }
            });
            return true;
          }
          return false;
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
          });
          return false;
        }
      },

      // Profile State
      preferences: [],
      dietaryRestrictions: [],
      weeklyBudget: "75.00",
      location: "",

      // Profile Actions
      setPreferences: (preferences) =>
        set((state) => {
          state.preferences = preferences;
        }),
      setDietaryRestrictions: (restrictions) =>
        set((state) => {
          state.dietaryRestrictions = restrictions;
        }),
      setWeeklyBudget: (budget) =>
        set((state) => {
          state.weeklyBudget = budget;
        }),
      setLocation: (location) =>
        set((state) => {
          state.location = location;
        }),

      updateProfile: async (data) => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
        });

        try {
          const response = await apiService.updateProfile({
            preferences: data.preferences,
            dietary_restrictions: data.dietary_restrictions,
            weekly_budget: get().weeklyBudget,
            location: get().location,
          });

          if (response.success && response.data) {
            set((state) => {
              state.user = response.data!;
              state.preferences = response.data!.profile.preferences;
              state.dietaryRestrictions =
                response.data!.profile.dietary_restrictions;
              state.weeklyBudget = response.data!.profile.weekly_budget;
              state.location = response.data!.profile.location;
              state.isLoading = false;
            });
            return true;
          } else {
            set((state) => {
              state.error = response.message || "Profile update failed";
              state.isLoading = false;
            });
            return false;
          }
        } catch (error: any) {
          set((state) => {
            state.error = error.message;
            state.isLoading = false;
          });
          return false;
        }
      },

      loadProfile: async () => {
        try {
          const response = await apiService.getProfile();

          if (response.success && response.data) {
            const profile = response.data.profile;
            set((state) => {
              state.preferences = profile.preferences;
              state.dietaryRestrictions = profile.dietary_restrictions;
              state.weeklyBudget = profile.weekly_budget;
              state.location = profile.location;
            });
          }
        } catch (error: any) {
          console.log("Profile load error:", error);
        }
      },

      // Settings State
      theme: "system",
      notifications: {
        mealPlanReminders: true,
        shoppingReminders: true,
        reviewReminders: true,
      },
      biometricAuth: false,
      language: "en",

      // Settings Actions
      setTheme: (theme) =>
        set((state) => {
          state.theme = theme;
        }),
      setNotifications: (notifications) =>
        set((state) => {
          state.notifications = { ...state.notifications, ...notifications };
        }),
      setBiometricAuth: (enabled) =>
        set((state) => {
          state.biometricAuth = enabled;
        }),
      setLanguage: (language) =>
        set((state) => {
          state.language = language;
        }),

      loadSettings: async () => {
        try {
          const settings = await AsyncStorage.getItem(
            STORAGE_KEYS.APP_SETTINGS
          );
          if (settings) {
            const parsedSettings = JSON.parse(settings);
            set((state) => {
              Object.assign(state, parsedSettings);
            });
          }
        } catch (error) {
          console.log("Settings load error:", error);
        }
      },

      saveSettings: async () => {
        try {
          const { theme, notifications, biometricAuth, language } = get();
          const settings = { theme, notifications, biometricAuth, language };
          await AsyncStorage.setItem(
            STORAGE_KEYS.APP_SETTINGS,
            JSON.stringify(settings)
          );
        } catch (error) {
          console.log("Settings save error:", error);
        }
      },
    }))
  )
);

// Selectors for easy access to specific parts of the state
export const useAuthState = () =>
  useStore((state) => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
    emailVerificationPending: state.emailVerificationPending,
  }));

export const useAuthActions = () =>
  useStore((state) => ({
    login: state.login,
    register: state.register,
    logout: state.logout,
    verifyEmail: state.verifyEmail,
    resendVerification: state.resendVerification,
    checkAuthStatus: state.checkAuthStatus,
  }));

// Legacy hook for backward compatibility - not recommended for components
export const useAuth = () =>
  useStore((state) => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
    emailVerificationPending: state.emailVerificationPending,
    login: state.login,
    register: state.register,
    logout: state.logout,
    verifyEmail: state.verifyEmail,
    resendVerification: state.resendVerification,
    checkAuthStatus: state.checkAuthStatus,
  }));

export const useMealPlan = () =>
  useStore((state) => ({
    currentMealPlan: state.currentMealPlan,
    isGenerating: state.isGenerating,
    generationProgress: state.generationProgress,
    lastGenerated: state.lastGenerated,
    error: state.error,
    generateMealPlan: state.generateMealPlan,
    getCurrentMealPlan: state.getCurrentMealPlan,
    archiveMealPlan: state.archiveMealPlan,
  }));

export const useHistory = () =>
  useStore((state) => ({
    history: state.history,
    isLoading: state.isLoading,
    hasMore: state.hasMore,
    filters: state.filters,
    error: state.error,
    loadHistory: state.loadHistory,
    loadMoreHistory: state.loadMoreHistory,
    setFilters: state.setFilters,
    rateMealPlan: state.rateMealPlan,
  }));

export const useProfile = () =>
  useStore((state) => ({
    preferences: state.preferences,
    dietaryRestrictions: state.dietaryRestrictions,
    weeklyBudget: state.weeklyBudget,
    location: state.location,
    isLoading: state.isLoading,
    error: state.error,
    updateProfile: state.updateProfile,
    loadProfile: state.loadProfile,
    setPreferences: state.setPreferences,
    setDietaryRestrictions: state.setDietaryRestrictions,
    setWeeklyBudget: state.setWeeklyBudget,
    setLocation: state.setLocation,
  }));

export const useSettings = () =>
  useStore((state) => ({
    theme: state.theme,
    notifications: state.notifications,
    biometricAuth: state.biometricAuth,
    language: state.language,
    setTheme: state.setTheme,
    setNotifications: state.setNotifications,
    setBiometricAuth: state.setBiometricAuth,
    setLanguage: state.setLanguage,
    loadSettings: state.loadSettings,
    saveSettings: state.saveSettings,
  }));
