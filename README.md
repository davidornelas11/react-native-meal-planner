# 🍽️ Meal Planner App

A comprehensive React Native mobile application that integrates with a Django meal planning API to provide AI-powered meal planning with user authentication, meal plan history tracking, and a seamless user experience.

## 📱 Features

### 🔐 Authentication System
- User Registration with email verification flow
- Login/Logout with secure token management
- Email Verification handling with resend functionality
- Token Refresh mechanism for session management
- Secure storage using Expo SecureStore

### 👤 User Profile Management
- Profile Setup with dietary preferences and restrictions
- Budget Management for weekly meal planning
- Location Settings for shopping optimization
- Preference Customization (cuisine types, cooking time, etc.)

### 🍳 Meal Planning Core Features
- AI Meal Plan Generation with loading states and progress indicators
- Current Meal Plan Viewing with detailed meal information
- Shopping List Integration with organized categories
- Nutritional Information display with visual summaries

### 📊 Meal Plan History & Analytics
- Historical Meal Plans with filtering by date/month/year
- Rating & Review System for completed meal plans
- Personal Notes on meal plan experiences
- Analytics Dashboard showing preferences and completion rates

### ✨ Enhanced User Experience
- Modern, intuitive UI with food-friendly color palette
- Smooth animations and micro-interactions
- Loading states and error handling
- Pull-to-refresh functionality
- Empty states with helpful guidance

## 🏗️ Technical Architecture

### Frontend Stack
- **React Native (Expo)** - Mobile app framework
- **TypeScript** - Type safety and better development experience
- **React Navigation** - Navigation library for screen management
- **Zustand** - State management with immer for immutable updates
- **Expo SDK** - Development platform and native modules

### Backend Integration
The app integrates with a Django REST API with the following endpoints:

#### Authentication Endpoints
- `POST /auth/register/` - User registration
- `POST /auth/login/` - User login
- `POST /auth/logout/` - User logout
- `POST /auth/verify-email/` - Email verification
- `POST /auth/resend-verification/` - Resend verification email
- `POST /auth/refresh/` - Refresh access token

#### Profile Management
- `GET /auth/profile/` - Get user profile
- `PUT /auth/profile/update/` - Update profile
- `PUT /auth/profile/location/` - Update location

#### Meal Planning
- `POST /api/profiles/{id}/trigger-meal-plan/` - Generate new meal plan
- `GET /api/meal-plan/` - Get current meal plan
- `GET /api/email-verification-status/` - Check verification status

#### Meal Plan History
- `GET /api/meal-plan/history/` - Get meal plan history
- `GET /api/meal-plan/history/{id}/` - Get specific historical plan
- `PUT /api/meal-plan/history/{id}/update/` - Rate and review plan
- `POST /api/meal-plan/archive/` - Archive current plan

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MealPlannerApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   - Update the API base URL in `src/constants/index.ts`
   - Set up your Django backend API at `http://localhost:8000` (development)

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web (for testing)
   npm run web
   ```

## 📁 Project Structure

```
MealPlannerApp/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── common/          # General purpose components
│   │   ├── forms/           # Form-specific components
│   │   ├── charts/          # Chart and visualization components
│   │   └── cards/           # Card-based components
│   ├── screens/             # Screen components
│   │   ├── auth/            # Authentication screens
│   │   ├── main/            # Main app screens
│   │   ├── meal-plans/      # Meal planning screens
│   │   ├── history/         # History and analytics screens
│   │   └── profile/         # Profile management screens
│   ├── navigation/          # Navigation configuration
│   ├── services/            # API services and external integrations
│   ├── store/               # Zustand state management
│   ├── types/               # TypeScript type definitions
│   ├── constants/           # App constants and configuration
│   ├── utils/               # Utility functions
│   └── hooks/               # Custom React hooks
├── assets/                  # Static assets (images, fonts)
├── App.tsx                  # Main app component
└── README.md               # Project documentation
```

## 🎨 Design System

### Color Palette
- **Primary**: Green tones (#22c55e, #16a34a) - Represents freshness and health
- **Secondary**: Orange tones (#f97316, #ea580c) - Warm, appetizing colors
- **Accent**: Yellow tones (#f59e0b, #d97706) - Energy and positivity
- **Neutral**: Gray scale for text and backgrounds
- **Semantic**: Success, error, warning, and info colors

### Typography
- Consistent font sizes using 8px grid system
- Font weights: light, regular, medium, bold
- Proper text hierarchy and line heights

### Spacing & Layout
- 8px grid system for consistent spacing
- Responsive layouts with flexbox
- Proper touch targets (44px minimum)

### Components
- Card-based layouts with shadows
- Consistent border radius (4px, 8px, 12px, 16px)
- Smooth animations and transitions
- Loading states and skeleton screens

## 🔧 Configuration

### API Configuration
Update the API base URL in `src/constants/index.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__ ? 'http://localhost:8000' : 'https://your-production-api.com',
  // ... other config
};
```

### Environment Variables
The app supports different environments through the `__DEV__` flag:
- Development: Uses localhost backend
- Production: Uses production API URL

## 🧪 Testing

### Unit Testing
```bash
npm test
```

### Integration Testing
```bash
npm run test:integration
```

### E2E Testing
```bash
npm run test:e2e
```

## 📱 Platform Support

- **iOS**: iOS 13.0+
- **Android**: Android 7.0+ (API level 24+)
- **Web**: Modern browsers (for development/testing)

## 🔒 Security Features

- Secure token storage using Expo SecureStore
- Automatic token refresh
- Input validation and sanitization
- Secure API communication with HTTPS
- Error handling that doesn't expose sensitive information

## 🎯 Performance Optimizations

- Image optimization and lazy loading
- List virtualization for large datasets
- Efficient state management with Zustand
- Code splitting and tree shaking
- Memory management and cleanup

## 📦 Dependencies

### Core Dependencies
- `expo` - Development platform
- `react-native` - Mobile framework
- `@react-navigation/native` - Navigation
- `zustand` - State management
- `axios` - HTTP client
- `expo-secure-store` - Secure storage

### UI & Styling
- `expo-linear-gradient` - Gradient backgrounds
- `@expo/vector-icons` - Icon library
- `expo-constants` - App constants

### Development Dependencies
- `typescript` - Type checking
- `@types/react` - React types
- `@babel/core` - JavaScript compiler

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@mealplannerapp.com or create an issue in the repository.

## 🗺️ Roadmap

- [ ] Push notifications for meal reminders
- [ ] Offline support for meal plans
- [ ] Dark mode theme
- [ ] Biometric authentication
- [ ] Social sharing features
- [ ] Recipe variations and substitutions
- [ ] Integration with grocery delivery services
- [ ] Nutritional goal tracking
- [ ] Family meal planning features
- [ ] Recipe photo uploads

## 🙏 Acknowledgments

- Thanks to the React Native and Expo communities
- UI/UX inspiration from modern food and lifestyle apps
- Backend API powered by Django REST Framework 