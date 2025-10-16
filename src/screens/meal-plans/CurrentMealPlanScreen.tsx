import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useMealPlan } from '../../store';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS, DAYS_OF_WEEK } from '../../constants';
import { DailyMeals, Meal } from '../../types';

const CurrentMealPlanScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { currentMealPlan, getCurrentMealPlan } = useMealPlan();

  useEffect(() => {
    getCurrentMealPlan();
  }, []);

  const renderMealCard = (meal: Meal, mealType: string) => (
    <TouchableOpacity style={styles.mealCard}>
      <View style={styles.mealHeader}>
        <Text style={styles.mealName}>{meal.name}</Text>
        <Text style={styles.mealCost}>${meal.cost}</Text>
      </View>
      <Text style={styles.mealTime}>{meal.prep_time}</Text>
      <Text style={styles.ingredientCount}>{meal.ingredients.length} ingredients</Text>
    </TouchableOpacity>
  );

  const renderDayCard = ({ item }: { item: DailyMeals }) => (
    <View style={styles.dayCard}>
      <Text style={styles.dayTitle}>{item.day}</Text>
      
      <View style={styles.mealsContainer}>
        <View style={styles.mealSection}>
          <Text style={styles.mealTypeTitle}>Breakfast</Text>
          {renderMealCard(item.breakfast, 'breakfast')}
        </View>
        
        <View style={styles.mealSection}>
          <Text style={styles.mealTypeTitle}>Lunch</Text>
          {renderMealCard(item.lunch, 'lunch')}
        </View>
        
        <View style={styles.mealSection}>
          <Text style={styles.mealTypeTitle}>Dinner</Text>
          {renderMealCard(item.dinner, 'dinner')}
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="restaurant-outline" size={80} color={COLORS.neutral[300]} />
      <Text style={styles.emptyTitle}>No Meal Plan</Text>
      <Text style={styles.emptyText}>
        Generate a meal plan from the dashboard to get started
      </Text>
    </View>
  );

  if (!currentMealPlan) {
    return (
      <SafeAreaView style={styles.container}>
        {renderEmptyState()}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Meal Plan</Text>
          <Text style={styles.headerSubtitle}>
            Week of {new Date(currentMealPlan.week_of).toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="list-outline" size={24} color={COLORS.primary[600]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="share-outline" size={24} color={COLORS.primary[600]} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>${currentMealPlan.total_budget}</Text>
          <Text style={styles.statLabel}>Total Budget</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{currentMealPlan.shopping_list.length}</Text>
          <Text style={styles.statLabel}>Shopping Items</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{Math.round(currentMealPlan.nutritional_summary.daily_avg_calories)}</Text>
          <Text style={styles.statLabel}>Avg Calories</Text>
        </View>
      </View>

      <FlatList
        data={currentMealPlan.meals}
        renderItem={renderDayCard}
        keyExtractor={(item) => item.day}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral[200],
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.neutral[900],
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[600],
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    padding: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: 'white',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  statNumber: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.primary[600],
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.neutral[500],
    textTransform: 'uppercase',
    marginTop: SPACING.xs,
  },
  listContainer: {
    padding: SPACING.lg,
  },
  dayCard: {
    backgroundColor: 'white',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  dayTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.neutral[900],
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  mealsContainer: {
    gap: SPACING.md,
  },
  mealSection: {
    marginBottom: SPACING.sm,
  },
  mealTypeTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.neutral[600],
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  mealCard: {
    backgroundColor: COLORS.neutral[50],
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary[600],
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  mealName: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.neutral[900],
    flex: 1,
  },
  mealCost: {
    fontSize: FONT_SIZES.sm,
    fontWeight: 'bold',
    color: COLORS.success[600],
  },
  mealTime: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.neutral[500],
    marginBottom: SPACING.xs,
  },
  ingredientCount: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.neutral[400],
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.neutral[600],
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT_SIZES.base,
    color: COLORS.neutral[500],
    textAlign: 'center',
    lineHeight: FONT_SIZES.base * 1.5,
  },
});

export default CurrentMealPlanScreen; 