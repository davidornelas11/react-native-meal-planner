import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../store';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants';

const ProfileOverviewScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: async () => {
            await logout();
          }
        }
      ]
    );
  };

  const renderProfileHeader = () => (
    <LinearGradient
      colors={[COLORS.primary[600], COLORS.primary[700]]}
      style={styles.headerGradient}
    >
      <View style={styles.profileInfo}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person" size={40} color="white" />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.username}>{user?.username || 'User'}</Text>
          <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
        </View>
      </View>
    </LinearGradient>
  );

  const renderStatsCard = () => (
    <View style={styles.statsCard}>
      <Text style={styles.sectionTitle}>Quick Stats</Text>
      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <Ionicons name="restaurant" size={24} color={COLORS.primary[600]} />
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Meal Plans</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="star" size={24} color={COLORS.warning[500]} />
          <Text style={styles.statValue}>4.5</Text>
          <Text style={styles.statLabel}>Avg Rating</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="calendar" size={24} color={COLORS.success[600]} />
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>This Month</Text>
        </View>
      </View>
    </View>
  );

  const renderMenuItem = (
    icon: string, 
    title: string, 
    subtitle: string, 
    onPress: () => void,
    showChevron = true
  ) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={styles.menuIcon}>
          <Ionicons name={icon as any} size={20} color={COLORS.primary[600]} />
        </View>
        <View style={styles.menuContent}>
          <Text style={styles.menuTitle}>{title}</Text>
          <Text style={styles.menuSubtitle}>{subtitle}</Text>
        </View>
      </View>
      {showChevron && (
        <Ionicons name="chevron-forward" size={20} color={COLORS.neutral[400]} />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        {renderProfileHeader()}

        {/* Stats Card */}
        {renderStatsCard()}

        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile & Preferences</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'person-outline',
              'Edit Profile',
              'Update your personal information',
              () => {/* Navigate to edit profile */}
            )}
            {renderMenuItem(
              'restaurant-outline',
              'Dietary Preferences',
              'Manage your food preferences',
              () => {/* Navigate to preferences */}
            )}
            {renderMenuItem(
              'card-outline',
              'Budget Settings',
              'Set your weekly meal budget',
              () => {/* Navigate to budget settings */}
            )}
            {renderMenuItem(
              'location-outline',
              'Location',
              'Update your location for shopping',
              () => {/* Navigate to location settings */}
            )}
          </View>
        </View>

        {/* App Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'notifications-outline',
              'Notifications',
              'Manage notification preferences',
              () => {/* Navigate to notifications */}
            )}
            {renderMenuItem(
              'moon-outline',
              'Theme',
              'Switch between light and dark theme',
              () => {/* Navigate to theme settings */}
            )}
            {renderMenuItem(
              'shield-checkmark-outline',
              'Privacy & Security',
              'Manage privacy settings',
              () => {/* Navigate to privacy settings */}
            )}
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'help-circle-outline',
              'Help & FAQ',
              'Get help and find answers',
              () => {/* Navigate to help */}
            )}
            {renderMenuItem(
              'mail-outline',
              'Contact Support',
              'Get in touch with our team',
              () => {/* Open email */}
            )}
            {renderMenuItem(
              'information-circle-outline',
              'About',
              'App version and information',
              () => {/* Navigate to about */}
            )}
          </View>
        </View>

        {/* Logout Section */}
        <View style={styles.section}>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'log-out-outline',
              'Sign Out',
              'Sign out of your account',
              handleLogout,
              false
            )}
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.neutral[50],
  },
  headerGradient: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: 'white',
    marginBottom: SPACING.xs,
  },
  email: {
    fontSize: FONT_SIZES.base,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsCard: {
    backgroundColor: 'white',
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.neutral[900],
    marginTop: SPACING.sm,
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.neutral[500],
    textTransform: 'uppercase',
    marginTop: SPACING.xs,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.neutral[900],
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  menuContainer: {
    backgroundColor: 'white',
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral[100],
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.neutral[900],
    marginBottom: SPACING.xs,
  },
  menuSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[500],
  },
  bottomSpacer: {
    height: SPACING.xl,
  },
});

export default ProfileOverviewScreen; 