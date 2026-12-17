import React, { useState, createRef } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  Keyboard,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

import Loader from './components/Loader';
import { login } from '../services/auth';
import { API_URL } from '../services/config';
import { colors, spacing, radius, typography, shadow } from '../theme/theme';

const LoginScreen = ({ navigation }) => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errortext, setErrortext] = useState('');

  const passwordInputRef = createRef();

  const handleSubmitPress = async () => {
    setErrortext('');
    if (!userEmail) {
      setErrortext('Please enter your email');
      return;
    }
    if (!userPassword) {
      setErrortext('Please enter your password');
      return;
    }
    setLoading(true);
    try {
      await login(userEmail, userPassword);
      setLoading(false);
      navigation.replace('DrawerNavigationRoutes');
    } catch (error) {
      setLoading(false);
      let msg;
      if (error.response) {
        msg =
          (error.response.data && error.response.data.message) ||
          'Login failed. Please check your credentials.';
      } else if (error.request) {
        msg = `Cannot reach the server at ${API_URL}. Make sure the backend is running and your phone is on the same Wi-Fi.`;
      } else {
        msg = error.message || 'Login failed.';
      }
      setErrortext(msg);
    }
  };

  return (
    <View style={styles.screen}>
      <Loader loading={loading} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}>
        <KeyboardAvoidingView
          enabled
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {/* Brand */}
          <View style={styles.brand}>
            <View style={styles.logoBadge}>
              <Icon name="clipboard-check-outline" size={34} color={colors.white} />
            </View>
            <Text style={styles.brandName}>MyTrackBoard</Text>
            <Text style={styles.brandTagline}>Employee portal</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome back</Text>
            <Text style={styles.cardSubtitle}>Sign in to continue</Text>

            <Text style={styles.label}>Email</Text>
            <View style={styles.inputRow}>
              <Icon name="email-outline" size={20} color={colors.textFaint} />
              <TextInput
                style={styles.input}
                onChangeText={setUserEmail}
                placeholder="you@company.com"
                placeholderTextColor={colors.textFaint}
                autoCapitalize="none"
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() =>
                  passwordInputRef.current && passwordInputRef.current.focus()
                }
                blurOnSubmit={false}
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputRow}>
              <Icon name="lock-outline" size={20} color={colors.textFaint} />
              <TextInput
                style={styles.input}
                onChangeText={setUserPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.textFaint}
                ref={passwordInputRef}
                onSubmitEditing={Keyboard.dismiss}
                blurOnSubmit={false}
                secureTextEntry
                returnKeyType="go"
              />
            </View>

            {errortext ? (
              <View style={styles.errorBox}>
                <Icon name="alert-circle-outline" size={16} color={colors.danger} />
                <Text style={styles.errorText}>{errortext}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.85}
              onPress={handleSubmitPress}>
              <Text style={styles.buttonText}>Sign in</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.registerLink}
              onPress={() => navigation.navigate('RegisterScreen')}>
              <Text style={styles.registerText}>
                New here? <Text style={styles.registerAccent}>Register</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  brand: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...shadow,
  },
  brandName: {
    ...typography.h1,
    letterSpacing: 0.2,
  },
  brandTagline: {
    ...typography.muted,
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    ...shadow,
  },
  cardTitle: {
    ...typography.h2,
  },
  cardSubtitle: {
    ...typography.muted,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    paddingLeft: spacing.sm,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: '#FDECEC',
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginTop: spacing.md,
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    flex: 1,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    ...shadow,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  registerLink: {
    alignSelf: 'center',
    marginTop: spacing.lg,
    padding: spacing.sm,
  },
  registerText: {
    ...typography.muted,
  },
  registerAccent: {
    color: colors.primary,
    fontWeight: '700',
  },
});
