import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS, FONT_SIZE } from "../../theme/tokens";

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [vehicleModel, setVehicleModel] = useState("");

  const handleCreateAccount = () => {
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topSection}>
          <View style={styles.headerRow}>
            <Pressable
              style={styles.backBtn}
              onPress={() => router.back()}
              accessibilityLabel="Back to Sign In"
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={20}
                color={COLORS.onSurface}
              />
            </Pressable>
            <View style={styles.headerText}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>
                Get tailored guides and local spare-part help.
              </Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="e.g. Bilal Ahmed"
                placeholderTextColor={COLORS.onSurfaceMuted}
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.iconInputWrap}>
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
                  style={styles.iconInput}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="At least 8 characters"
                placeholderTextColor={COLORS.onSurfaceMuted}
                secureTextEntry
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Re-enter password"
                placeholderTextColor={COLORS.onSurfaceMuted}
                secureTextEntry
                style={styles.input}
              />
            </View>

            <View style={styles.vehicleSection}>
              <View style={styles.vehicleHeader}>
                <Text style={styles.vehicleTitle}>Quick Vehicle Setup</Text>
                <Text style={styles.optionalTag}>Optional</Text>
              </View>

              <View style={styles.typeGrid}>
                <Pressable
                  style={[
                    styles.typeBtn,
                    vehicleType === "Car" && styles.typeBtnActive,
                  ]}
                  onPress={() => setVehicleType("Car")}
                >
                  <MaterialCommunityIcons
                    name="car"
                    size={18}
                    color={
                      vehicleType === "Car"
                        ? COLORS.onPrimary
                        : COLORS.onSurfaceVariant
                    }
                  />
                  <Text
                    style={[
                      styles.typeBtnText,
                      vehicleType === "Car" && styles.typeBtnTextActive,
                    ]}
                  >
                    Car
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.typeBtn,
                    vehicleType === "Motorcycle" && styles.typeBtnActive,
                  ]}
                  onPress={() => setVehicleType("Motorcycle")}
                >
                  <MaterialCommunityIcons
                    name="motorbike"
                    size={18}
                    color={
                      vehicleType === "Motorcycle"
                        ? COLORS.onPrimary
                        : COLORS.onSurfaceVariant
                    }
                  />
                  <Text
                    style={[
                      styles.typeBtnText,
                      vehicleType === "Motorcycle" && styles.typeBtnTextActive,
                    ]}
                  >
                    Motorcycle
                  </Text>
                </Pressable>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Vehicle Model</Text>
                <TextInput
                  value={vehicleModel}
                  onChangeText={setVehicleModel}
                  placeholder="e.g. Honda Civic or Yamaha YBR 125"
                  placeholderTextColor={COLORS.onSurfaceMuted}
                  style={styles.input}
                />
              </View>
            </View>

            <Pressable style={styles.primaryBtn} onPress={handleCreateAccount}>
              <Text style={styles.primaryBtnText}>Create Account</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          style={styles.footerLink}
          onPress={() => router.replace("/(auth)/sign-in")}
        >
          <Text style={styles.footerMuted}>
            Already have an account?{" "}
            <Text style={styles.footerLinkBold}>Sign In</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  topSection: { gap: SPACING.xl },
  headerRow: { flexDirection: "row", alignItems: "center", gap: SPACING.md },
  backBtn: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: { flex: 1 },
  title: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: "700",
    color: COLORS.onSurface,
  },
  subtitle: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  fieldGroup: { gap: SPACING.xs },
  label: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurface,
  },
  input: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    fontSize: FONT_SIZE.bodyMd,
    color: COLORS.onSurface,
  },
  iconInputWrap: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: SPACING.md,
  },
  iconInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: SPACING.sm,
    fontSize: FONT_SIZE.bodyMd,
    color: COLORS.onSurface,
  },
  vehicleSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingTop: SPACING.md,
    gap: SPACING.md,
  },
  vehicleHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  vehicleTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  optionalTag: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "500",
    color: COLORS.onSurfaceMuted,
  },
  typeGrid: { flexDirection: "row", gap: SPACING.sm },
  typeBtn: {
    flex: 1,
    minHeight: SPACING.touchMin,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
  },
  typeBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeBtnText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurfaceVariant,
  },
  typeBtnTextActive: { color: COLORS.onPrimary },
  primaryBtn: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.xl,
  },
  primaryBtnText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: "600",
    color: COLORS.onPrimary,
  },
  footerLink: {
    minHeight: SPACING.touchMin,
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACING.xl,
  },
  footerMuted: {
    fontSize: FONT_SIZE.labelMd,
    color: COLORS.onSurfaceVariant,
  },
  footerLinkBold: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});
