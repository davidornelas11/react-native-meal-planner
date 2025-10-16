import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useHistory } from '../../store';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants';
import { MealPlanHistory } from '../../types';

const HistoryListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { history, isLoading, loadHistory } = useHistory();

  useEffect(() => {
    loadHistory(true);
  }, []);

  const renderRatingStars = (rating: number | null) => {
    if (!rating) return <Text style={styles.noRating}>Not rated</Text>;
    
    return (
      <View style={styles.ratingContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Ionicons
            key={star}
            name={star <= rating ? 'star' : 'star-outline'}
            size={16}
            color={COLORS.warning[500]}
          />
        ))}
      </View>
    );
  };

  const renderHistoryItem = ({ item }: { item: MealPlanHistory }) => (
    <TouchableOpacity 
      style={styles.historyCard}
      onPress={() => {/* Navigate to detail */}}
    >
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.weekRange}>
            {new Date(item.week_start_date).toLocaleDateString()} - {new Date(item.week_end_date).toLocaleDateString()}
          </Text>
          <Text style={styles.yearMonth}>
            {new Date(item.week_start_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </Text>
        </View>
        <View style={styles.completionBadge}>
          <Ionicons 
            name={item.was_completed ? 'checkmark-circle' : 'time-outline'} 
            size={20} 
            color={item.was_completed ? COLORS.success[600] : COLORS.warning[600]} 
          />
        </View>
      </View>

      <View style={styles.cardStats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>${item.total_budget}</Text>
          <Text style={styles.statLabel}>Budget</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{item.meal_count}</Text>
          <Text style={styles.statLabel}>Meals</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{item.shopping_list_items}</Text>
          <Text style={styles.statLabel}>Items</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        {renderRatingStars(item.user_rating)}
        <Ionicons name="chevron-forward" size={20} color={COLORS.neutral[400]} />
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="time-outline" size={80} color={COLORS.neutral[300]} />
      <Text style={styles.emptyTitle}>No History Yet</Text>
      <Text style={styles.emptyText}>
        Your completed meal plans will appear here
      </Text>
    </View>
  );

  if (isLoading && history.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary[600]} />
          <Text style={styles.loadingText}>Loading history...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meal Plan History</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={24} color={COLORS.primary[600]} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={history}
        renderItem={renderHistoryItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={history.length === 0 ? styles.emptyListContainer : styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={isLoading}
        onRefresh={() => loadHistory(true)}
        ListEmptyComponent={renderEmptyState}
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
  filterButton: {
    padding: SPACING.sm,
  },
  listContainer: {
    padding: SPACING.lg,
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  weekRange: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.neutral[900],
  },
  yearMonth: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[500],
    marginTop: SPACING.xs,
  },
  completionBadge: {
    padding: SPACING.xs,
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.neutral[100],
    marginBottom: SPACING.md,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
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
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  noRating: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[400],
    fontStyle: 'italic',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: FONT_SIZES.base,
    color: COLORS.neutral[600],
    marginTop: SPACING.md,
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

export default HistoryListScreen; 