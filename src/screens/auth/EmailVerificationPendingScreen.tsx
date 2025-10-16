import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants';

const EmailVerificationPendingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const resendVerification = useStore((state) => state.resendVerification);
  const logout = useStore((state) => state.logout);
  const isLoading = useStore((state) => state.isLoading);
  
  const email = route.params?.email || '';

  const handleResendCode = async () => {
    const success = await resendVerification();
    
    if (success) {
      Alert.alert('Code Sent', 'A new verification code has been sent to your email.');
    } else {
      Alert.alert('Error', 'Failed to resend verification code. Please try again.');
    }
  };

  const handleEnterCode = () => {
    navigation.navigate('EmailVerification', { email });
  };

  const handleLogout = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out? You will need to sign in again to verify your email.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.navigate('Welcome');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="mail-unread" size={80} color={COLORS.warning[500]} />
        </View>

        {/* Title and Description */}
        <Text style={styles.title}>Check Your Email</Text>
        <Text style={styles.description}>
          We've sent a verification link to{'\n'}
          <Text style={styles.emailText}>{email}</Text>
          {'\n\n'}
          Please check your inbox and click the verification link or enter the verification code to continue.
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleEnterCode}
          >
            <Text style={styles.primaryButtonText}>Enter Verification Code</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleResendCode}
            disabled={isLoading}
          >
            <Text style={[styles.secondaryButtonText, isLoading && styles.disabledText]}>
              {isLoading ? 'Sending...' : 'Resend Email'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Help Text */}
        <View style={styles.helpContainer}>
          <Ionicons name="information-circle-outline" size={16} color={COLORS.neutral[500]} />
          <Text style={styles.helpText}>
            Check your spam folder if you don't see the email in your inbox
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sign out and try again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.warning[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING['2xl'],
  },
  title: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: 'bold',
    color: COLORS.neutral[900],
    marginBottom: SPACING.lg,
    textAlign: 'center',
  },
  description: {
    fontSize: FONT_SIZES.base,
    color: COLORS.neutral[600],
    textAlign: 'center',
    lineHeight: FONT_SIZES.base * 1.5,
    marginBottom: SPACING['2xl'],
  },
  emailText: {
    fontWeight: '600',
    color: COLORS.primary[600],
  },
  buttonContainer: {
    width: '100%',
    marginBottom: SPACING.xl,
  },
  primaryButton: {
    backgroundColor: COLORS.primary[600],
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
  },
  primaryButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primary[600],
  },
  secondaryButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.primary[600],
    textAlign: 'center',
  },
  disabledText: {
    color: COLORS.neutral[400],
  },
  helpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.neutral[50],
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.xl,
  },
  helpText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[600],
    marginLeft: SPACING.sm,
    flex: 1,
  },
  footer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  logoutButton: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  logoutText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[500],
    textDecorationLine: 'underline',
  },
});

export default EmailVerificationPendingScreen; 