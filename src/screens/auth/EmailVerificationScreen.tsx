import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants';

const EmailVerificationScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const verifyEmail = useStore((state) => state.verifyEmail);
  const resendVerification = useStore((state) => state.resendVerification);
  const isLoading = useStore((state) => state.isLoading);
  
  const email = route.params?.email || '';
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<TextInput[]>([]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...verificationCode];
    newCode[index] = text;
    setVerificationCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else if (text && index === 5) {
      // If this is the last input and user entered a digit, dismiss keyboard
      Keyboard.dismiss();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = verificationCode.join('');
    
    if (code.length !== 6) {
      Alert.alert('Invalid Code', 'Please enter the complete 6-digit verification code.');
      return;
    }

    const success = await verifyEmail(code);
    
    if (success) {
      Alert.alert('Success', 'Email verified successfully!', [
        { text: 'OK', onPress: () => navigation.reset({ index: 0, routes: [{ name: 'MainApp' }] }) }
      ]);
    } else {
      Alert.alert('Verification Failed', 'Invalid or expired verification code.');
    }
  };

  const handleResendCode = async () => {
    const success = await resendVerification();
    
    if (success) {
      Alert.alert('Code Sent', 'A new verification code has been sent to your email.');
      setVerificationCode(['', '', '', '', '', '']);
    } else {
      Alert.alert('Error', 'Failed to resend verification code. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Ionicons name="arrow-back" size={24} color={COLORS.neutral[700]} />
              </TouchableOpacity>
              
              <View style={styles.iconContainer}>
                <Ionicons name="mail" size={60} color={COLORS.primary[600]} />
              </View>
              
              <Text style={styles.title}>Verify Your Email</Text>
              <Text style={styles.subtitle}>
                We've sent a 6-digit code to{'\n'}
                <Text style={styles.emailText}>{email}</Text>
              </Text>
            </View>

            {/* Verification Code Input */}
            <View style={styles.codeContainer}>
              {verificationCode.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => { if (ref) inputRefs.current[index] = ref; }}
                  style={[
                    styles.codeInput,
                    digit ? styles.codeInputFilled : null
                  ]}
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  selectTextOnFocus
                  editable={!isLoading}
                  returnKeyType="done"
                />
              ))}
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              style={[styles.verifyButton, isLoading && styles.disabledButton]}
              onPress={handleVerify}
              disabled={isLoading}
            >
              <Text style={styles.verifyButtonText}>
                {isLoading ? 'Verifying...' : 'Verify Email'}
              </Text>
            </TouchableOpacity>

            {/* Resend Code */}
            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive the code? </Text>
              <TouchableOpacity onPress={handleResendCode} disabled={isLoading}>
                <Text style={[styles.resendLink, isLoading && styles.disabledText]}>
                  Send again
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    paddingTop: SPACING.xl,
    paddingBottom: SPACING['2xl'],
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: SPACING.xl,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: 'bold',
    color: COLORS.neutral[900],
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.base,
    color: COLORS.neutral[600],
    textAlign: 'center',
    lineHeight: FONT_SIZES.base * 1.5,
  },
  emailText: {
    fontWeight: '600',
    color: COLORS.primary[600],
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING['2xl'],
    paddingHorizontal: SPACING.md,
  },
  codeInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: COLORS.neutral[300],
    borderRadius: BORDER_RADIUS.md,
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    textAlign: 'center',
    color: COLORS.neutral[900],
    backgroundColor: COLORS.neutral[50],
  },
  codeInputFilled: {
    borderColor: COLORS.primary[600],
    backgroundColor: COLORS.primary[50],
  },
  verifyButton: {
    backgroundColor: COLORS.primary[600],
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.xl,
  },
  disabledButton: {
    backgroundColor: COLORS.neutral[400],
  },
  verifyButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.neutral[600],
  },
  resendLink: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary[600],
    fontWeight: '600',
  },
  disabledText: {
    color: COLORS.neutral[400],
  },
});

export default EmailVerificationScreen; 