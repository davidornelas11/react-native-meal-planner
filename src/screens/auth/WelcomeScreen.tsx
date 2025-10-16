import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants';

const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[COLORS.primary[500], COLORS.primary[700]]}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* App Logo/Icon */}
          <View style={styles.logoContainer}>
            <Ionicons name="restaurant" size={80} color="white" />
          </View>

          {/* App Title */}
          <Text style={styles.title}>Meal Planner</Text>
          <Text style={styles.subtitle}>
            AI-powered meal planning made simple
          </Text>

          {/* Features List */}
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Ionicons name="sparkles" size={20} color="white" />
              <Text style={styles.featureText}>AI-generated meal plans</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="list" size={20} color="white" />
              <Text style={styles.featureText}>Smart shopping lists</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="analytics" size={20} color="white" />
              <Text style={styles.featureText}>Nutritional tracking</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="time" size={20} color="white" />
              <Text style={styles.featureText}>Meal plan history</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.secondaryButtonText}>I already have an account</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES['4xl'],
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: SPACING['2xl'],
  },
  featuresContainer: {
    alignSelf: 'stretch',
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  featureText: {
    fontSize: FONT_SIZES.base,
    color: 'white',
    marginLeft: SPACING.md,
  },
  buttonContainer: {
    paddingBottom: SPACING.xl,
  },
  primaryButton: {
    backgroundColor: 'white',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
  },
  primaryButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.primary[600],
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    borderColor: 'white',
  },
  secondaryButtonText: {
    fontSize: FONT_SIZES.base,
    color: 'white',
    textAlign: 'center',
  },
});

export default WelcomeScreen; 