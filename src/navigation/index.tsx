import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, useStore } from '../store';
import { COLORS } from '../constants';

// Import screens
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import EmailVerificationScreen from '../screens/auth/EmailVerificationScreen';
import EmailVerificationPendingScreen from '../screens/auth/EmailVerificationPendingScreen';

import DashboardScreen from '../screens/main/DashboardScreen';
import CurrentMealPlanScreen from '../screens/meal-plans/CurrentMealPlanScreen';
import HistoryListScreen from '../screens/history/HistoryListScreen';
import ProfileOverviewScreen from '../screens/profile/ProfileOverviewScreen';

// Stack navigators
const RootStack = createStackNavigator();
const AuthStack = createStackNavigator();
const MainTabs = createBottomTabNavigator();
const HomeStack = createStackNavigator();
const MealPlanStack = createStackNavigator();
const HistoryStack = createStackNavigator();
const ProfileStack = createStackNavigator();

// Auth Stack Navigator
function AuthNavigator() {
  const emailVerificationPending = useStore((state) => state.emailVerificationPending);
  const user = useStore((state) => state.user);
  
  // Determine initial route and params
  let initialRouteName = "Welcome";
  let initialParams = {};
  if (emailVerificationPending && user?.email) {
    initialRouteName = "EmailVerificationPending";
    initialParams = { email: user.email };
  }

  return (
    <AuthStack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerShown: false,
      }}
    >
      <AuthStack.Screen name="Welcome" component={WelcomeScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
      <AuthStack.Screen name="EmailVerification" component={EmailVerificationScreen} />
      <AuthStack.Screen 
        name="EmailVerificationPending" 
        component={EmailVerificationPendingScreen}
        initialParams={initialParams}
      />
    </AuthStack.Navigator>
  );
}

// Home Stack Navigator
function HomeNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary[600],
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <HomeStack.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
        options={{ title: 'Meal Planner' }}
      />
    </HomeStack.Navigator>
  );
}

// Meal Plan Stack Navigator
function MealPlanNavigator() {
  return (
    <MealPlanStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary[600],
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <MealPlanStack.Screen 
        name="CurrentMealPlan" 
        component={CurrentMealPlanScreen} 
        options={{ title: 'Current Meal Plan' }}
      />
    </MealPlanStack.Navigator>
  );
}

// History Stack Navigator
function HistoryNavigator() {
  return (
    <HistoryStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary[600],
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <HistoryStack.Screen 
        name="HistoryList" 
        component={HistoryListScreen} 
        options={{ title: 'Meal Plan History' }}
      />
    </HistoryStack.Navigator>
  );
}

// Profile Stack Navigator
function ProfileNavigator() {
  return (
    <ProfileStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary[600],
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <ProfileStack.Screen 
        name="ProfileOverview" 
        component={ProfileOverviewScreen} 
        options={{ title: 'Profile' }}
      />
    </ProfileStack.Navigator>
  );
}

// Main Tab Navigator
function MainTabNavigator() {
  return (
    <MainTabs.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'MealPlans') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          } else if (route.name === 'History') {
            iconName = focused ? 'time' : 'time-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary[600],
        tabBarInactiveTintColor: COLORS.neutral[400],
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: COLORS.neutral[200],
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <MainTabs.Screen 
        name="Home" 
        component={HomeNavigator}
        options={{ title: 'Home' }}
      />
      <MainTabs.Screen 
        name="MealPlans" 
        component={MealPlanNavigator}
        options={{ title: 'Meal Plans' }}
      />
      <MainTabs.Screen 
        name="History" 
        component={HistoryNavigator}
        options={{ title: 'History' }}
      />
      <MainTabs.Screen 
        name="Profile" 
        component={ProfileNavigator}
        options={{ title: 'Profile' }}
      />
    </MainTabs.Navigator>
  );
}

// Main App Navigator
function AppNavigator() {
  const isAuthenticated = useStore((state) => state.isAuthenticated);
  const emailVerificationPending = useStore((state) => state.emailVerificationPending);
  const hasCheckedAuth = useRef(false);

  // Check authentication status on app start
  useEffect(() => {
    if (!hasCheckedAuth.current) {
      hasCheckedAuth.current = true;
      // Get checkAuthStatus directly from the store to avoid re-render issues
      const checkAuthStatus = useStore.getState().checkAuthStatus;
      checkAuthStatus();
    }
  }, []);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated || emailVerificationPending ? (
          <RootStack.Screen name="AuthStack" component={AuthNavigator} />
        ) : (
          <RootStack.Screen name="MainApp" component={MainTabNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator; 