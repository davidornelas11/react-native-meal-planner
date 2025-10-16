import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth, useMealPlan } from '../../store';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants';

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { currentMealPlan, isGenerating, generationProgress, getCurrentMealPlan } = useMealPlan();

  useEffect(() => {
    getCurrentMealPlan();
  }, []);

  const handleGenerateMealPlan = () => {
    // Navigate to meal plan generation flow
    // For now, we'll simulate the generation
    if (user?.id) {
      // generateMealPlan(user.id);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const renderMealPlanCard = () => {
    if (isGenerating) {
      return (
        <View style={styles.mealPlanCard}>
          <LinearGradient
            colors={[COLORS.primary[100], COLORS.primary[50]]}
            style={styles.cardGradient}
          >
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={COLORS.primary[600]} />
              <Text style={styles.loadingText}>Generating your meal plan...</Text>
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { width: `${generationProgress}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>{generationProgress}%</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
      );
    }

    if (currentMealPlan) {
      return (
        <TouchableOpacity 
          style={styles.mealPlanCard}
          onPress={() => navigation.navigate('MealPlans')}
        >
          <LinearGradient
            colors={[COLORS.primary[600], COLORS.primary[700]]}
            style={styles.cardGradient}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Current Meal Plan</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </View>
            <Text style={styles.cardSubtitle}>
              Week of {new Date(currentMealPlan.week_of).toLocaleDateString()}
            </Text>
            <View style={styles.mealPlanStats}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>{currentMealPlan.meals.length}</Text>
                <Text style={styles.statLabel}>Days</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>${currentMealPlan.total_budget}</Text>
                <Text style={styles.statLabel}>Budget</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>{currentMealPlan.shopping_list.length}</Text>
                <Text style={styles.statLabel}>Items</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.mealPlanCard}>
        <LinearGradient
          colors={[COLORS.neutral[100], COLORS.neutral[50]]}
          style={styles.cardGradient}
        >
          <View style={styles.emptyStateContainer}>
            <Ionicons name="restaurant-outline" size={60} color={COLORS.neutral[400]} />
            <Text style={styles.emptyStateTitle}>No Meal Plan Yet</Text>
            <Text style={styles.emptyStateText}>
              Generate your first AI-powered meal plan to get started
            </Text>
            <TouchableOpacity 
              style={styles.generateButton}
              onPress={handleGenerateMealPlan}
            >
              <Text style={styles.generateButtonText}>Generate Meal Plan</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    );
  };

  const renderQuickActions = () => (
    <View style={styles.quickActionsContainer}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity 
          style={styles.quickActionCard}
          onPress={() => navigation.navigate('MealPlans')}
        >
          <View style={[styles.quickActionIcon, { backgroundColor: COLORS.primary[100] }]}>
            <Ionicons name="restaurant" size={24} color={COLORS.primary[600]} />
          </View>
          <Text style={styles.quickActionTitle}>Meal Plans</Text>
          <Text style={styles.quickActionSubtitle}>View current plan</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.quickActionCard}
          onPress={() => navigation.navigate('History')}
        >
          <View style={[styles.quickActionIcon, { backgroundColor: COLORS.secondary[100] }]}>
            <Ionicons name="time" size={24} color={COLORS.secondary[600]} />
          </View>
          <Text style={styles.quickActionTitle}>History</Text>
          <Text style={styles.quickActionSubtitle}>Past meal plans</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.quickActionCard}
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={[styles.quickActionIcon, { backgroundColor: COLORS.accent[100] }]}>
            <Ionicons name="person" size={24} color={COLORS.accent[600]} />
          </View>
          <Text style={styles.quickActionTitle}>Profile</Text>
          <Text style={styles.quickActionSubtitle}>Preferences</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.quickActionCard}
          onPress={handleGenerateMealPlan}
        >
          <View style={[styles.quickActionIcon, { backgroundColor: COLORS.success[100] }]}>
            <Ionicons name="add-circle" size={24} color={COLORS.success[600]} />
          </View>
          <Text style={styles.quickActionTitle}>Generate</Text>
          <Text style={styles.quickActionSubtitle}>New meal plan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.username}>{user?.username || 'User'}</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => {/* Handle notifications */}}
          >
            <Ionicons name="notifications-outline" size={24} color={COLORS.neutral[700]} />
          </TouchableOpacity>
        </View>

        {/* Meal Plan Card */}
        {renderMealPlanCard()}

        {/* Quick Actions */}
        {renderQuickActions()}

        {/* Weekly Summary (placeholder for future implementation) */}
        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryText}>
              Weekly summary and analytics will appear here
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.neutral[50],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: 'white',
  },
  greeting: {
    fontSize: FONT_SIZES.base,
    color: COLORS.neutral[600],
  },
  username: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.neutral[900],
  },
  notificationButton: {
    padding: SPACING.sm,
  },
  mealPlanCard: {
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  cardGradient: {
    padding: SPACING.lg,
    minHeight: 180,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cardTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: 'white',
  },
  cardSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: SPACING.lg,
  },
  mealPlanStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'uppercase',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  loadingText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.primary[700],
    marginTop: SPACING.md,
    fontWeight: '600',
  },
  progressContainer: {
    alignItems: 'center',
    marginTop: SPACING.lg,
    width: '100%',
  },
  progressBar: {
    width: '80%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary[600],
    borderRadius: BORDER_RADIUS.full,
  },
  progressText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary[700],
    marginTop: SPACING.sm,
    fontWeight: '600',
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  emptyStateTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.neutral[700],
    marginTop: SPACING.md,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[500],
    textAlign: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  generateButton: {
    backgroundColor: COLORS.primary[600],
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  generateButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: 'white',
  },
  quickActionsContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.neutral[900],
    marginBottom: SPACING.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  quickActionTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.neutral[900],
    marginBottom: SPACING.xs,
  },
  quickActionSubtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.neutral[500],
  },
  summaryContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  summaryText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[500],
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default DashboardScreen; 