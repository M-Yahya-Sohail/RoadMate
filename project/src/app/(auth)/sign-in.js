import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../theme/tokens';
import { DEMO_USER } from '../../data/staticData';

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_USER.email);
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topBlock}>
          <View style={styles.brandHeader}>
            <View style={styles.logoBox}>
              <MaterialCommunityIcons
                name="shield-car"
                size={26}
                color={COLORS.onPrimary}
              />
            </View>
            <Text style={styles.appName}>RoadMate</Text>
            <Text style={styles.subtitle}>
              Practical roadside guides &amp; community support.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Sign in to your account</Text>
              <Text style={styles.cardSubtitle}>
                Sync saved vehicles, spare part posts, and messages.
              </Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email address</Text>
              <View style={[styles.inputWrap, styles.inputFocused]}>
                <MaterialCommunityIcons
                  name="email-outline"
                  size={20}
                  color={COLORS.onSurfaceMuted}
                />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@example.com"
                  placeholderTextColor={COLORS.onSurfaceMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.inputWithIcon}
                />
              </View>
              <Text style={styles.helperText}>
                Enter the email linked to your RoadMate profile.
              </Text>
            </View>

            <View style={styles.fieldGroup}>
              <View style={styles.passwordLabelRow}>
                <Text style={styles.label}>Password</Text>
                <Pressable onPress={() => router.replace('/(tabs)')}>
                  <Text style={styles.linkText}>Forgot password?</Text>
                </Pressable>
              </View>
              <View style={styles.inputWrap}>
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={20}
                  color={COLORS.onSurfaceMuted}
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={COLORS.onSurfaceMuted}
                  secureTextEntry={!showPassword}
                  style={styles.inputWithIcon}
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeButton}
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                >
                  <MaterialCommunityIcons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={COLORS.onSurfaceMuted}
                  />
                </Pressable>
              </View>
            </View>

            <View style={styles.hintBanner}>
              <MaterialCommunityIcons
                name="information-outline"
                size={18}
                color={COLORS.onErrorContainer}
              />
              <Text style={styles.hintBannerText}>
                Password must be at least 8 characters if resetting.
              </Text>
            </View>

            <Pressable style={styles.primaryButton} onPress={handleSignIn}>
              <Text style={styles.primaryButtonText}>Sign In</Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <Pressable
                style={styles.footerLinkBtn}
                onPress={() => router.push('/(auth)/sign-up')}
              >
                <Text style={styles.footerMutedText}>
                  New to RoadMate?{' '}
                  <Text style={styles.footerBoldLink}>Create Account</Text>
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.bottomGuest}>
          <Pressable
            style={styles.guestChip}
            onPress={() => router.push('/(tabs)/guides')}
          >
            <MaterialCommunityIcons
              name="check-decagram"
              size={18}
              color={COLORS.success}
            />
            <Text style={styles.guestChipText}>
              Browse offline &amp; DIY guides first
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
  },
  topBlock: { gap: SPACING.xl },
  brandHeader: { gap: SPACING.sm },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  subtitle: {
    fontSize: FONT_SIZE.bodyMd,
    color: COLORS.onSurfaceVariant,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  cardHeader: { gap: SPACING.xs },
  cardTitle: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  cardSubtitle: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  fieldGroup: { gap: SPACING.xs },
  label: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '500',
    color: COLORS.onSurface,
  },
  inputWrap: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: SPACING.md,
  },
  inputFocused: { borderColor: COLORS.primary },
  inputWithIcon: {
    flex: 1,
    height: '100%',
    paddingHorizontal: SPACING.sm,
    fontSize: FONT_SIZE.bodyMd,
    color: COLORS.onSurface,
  },
  eyeButton: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helperText: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceMuted,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '500',
    color: COLORS.primary,
  },
  hintBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.errorContainer,
  },
  hintBannerText: {
    flex: 1,
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onErrorContainer,
  },
  primaryButton: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  primaryButtonText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: '600',
    color: COLORS.onPrimary,
  },
  dividerRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingTop: SPACING.xs,
    alignItems: 'center',
  },
  footerLinkBtn: {
    minHeight: SPACING.touchMin,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  footerMutedText: {
    fontSize: FONT_SIZE.labelMd,
    color: COLORS.onSurfaceVariant,
  },
  footerBoldLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  bottomGuest: {
    paddingTop: SPACING.xl,
    alignItems: 'center',
  },
  guestChip: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  guestChipText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '500',
    color: COLORS.primary,
  },
});