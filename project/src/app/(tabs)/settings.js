import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Switch,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS, FONT_SIZE } from "../../theme/tokens";
import { DEMO_USER, GUIDES } from "../../data/staticData";

export default function SettingsScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState(DEMO_USER.fullName);
  const [city, setCity] = useState("Gulberg, Lahore");
  const [vehicleType, setVehicleType] = useState(DEMO_USER.vehicleType);
  const [vehicleModel, setVehicleModel] = useState(DEMO_USER.vehicleModel);
  const [licenseNumber, setLicenseNumber] = useState("LHR-24-889412");
  const [licenseExpiry, setLicenseExpiry] = useState("2029-09-15");
  const [safetyTipsEnabled, setSafetyTipsEnabled] = useState(true);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const [showPasswordBox, setShowPasswordBox] = useState(false);
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");

  const offlineCount = GUIDES.filter((g) => g.savedOffline).length;

  const handleSaveProfile = () => {
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handleSignOut = () => {
    router.replace("/(auth)/sign-in");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerBlock}>
          <Text style={styles.pageTitle}>Settings</Text>
          <Text style={styles.subtitle}>
            Manage your profile, vehicle, license record, and account.
          </Text>
        </View>

        <View style={styles.profileBanner}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>BA</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {fullName || DEMO_USER.fullName}
            </Text>
            <Text style={styles.profileEmail}>{DEMO_USER.email}</Text>
          </View>
          <View style={styles.vehicleBadge}>
            <Text style={styles.vehicleBadgeText}>{vehicleType}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Profile Details</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Your full name"
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.readonlyBox}>
              <Text style={styles.readonlyText}>{DEMO_USER.email}</Text>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>City / Area</Text>
            <TextInput
              value={city}
              onChangeText={setCity}
              placeholder="e.g. Gulberg, Lahore"
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Vehicle &amp; Driving License</Text>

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
            <Text style={styles.label}>Vehicle Model &amp; Year</Text>
            <TextInput
              value={vehicleModel}
              onChangeText={setVehicleModel}
              placeholder="e.g. Suzuki Swift 2021"
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Driving License Number</Text>
            <TextInput
              value={licenseNumber}
              onChangeText={setLicenseNumber}
              placeholder="e.g. LHR-24-889412"
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>License Expiry Date</Text>
            <TextInput
              value={licenseExpiry}
              onChangeText={setLicenseExpiry}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.input}
            />
          </View>

          <Pressable style={styles.primaryBtn} onPress={handleSaveProfile}>
            <Text style={styles.primaryBtnText}>
              {savedFeedback ? "Changes Saved" : "Save Changes"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Offline &amp; Safety Preferences
          </Text>

          <Pressable
            style={styles.rowItem}
            onPress={() => router.push("/(tabs)/guides")}
          >
            <View style={styles.rowLeft}>
              <MaterialCommunityIcons
                name="check-decagram"
                size={20}
                color={COLORS.success}
              />
              <View>
                <Text style={styles.rowTitle}>Saved Offline Guides</Text>
                <Text style={styles.rowSub}>
                  {offlineCount} guides available without internet
                </Text>
              </View>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={COLORS.onSurfaceMuted}
            />
          </Pressable>

          <View style={styles.divider} />

          <View style={styles.rowItem}>
            <View style={styles.rowLeft}>
              <MaterialCommunityIcons
                name="shield-alert-outline"
                size={20}
                color={COLORS.warning}
              />
              <View style={styles.rowTextFlex}>
                <Text style={styles.rowTitle}>Public Meetup Reminders</Text>
                <Text style={styles.rowSub}>
                  Show safety banner in spare-part chats
                </Text>
              </View>
            </View>
            <Switch
              value={safetyTipsEnabled}
              onValueChange={setSafetyTipsEnabled}
              trackColor={{ false: COLORS.outlineStrong, true: COLORS.primary }}
              thumbColor={COLORS.surface}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Account &amp; Security</Text>

          <Pressable
            style={styles.rowItem}
            onPress={() => setShowPasswordBox((prev) => !prev)}
          >
            <View style={styles.rowLeft}>
              <MaterialCommunityIcons
                name="lock-reset"
                size={20}
                color={COLORS.primary}
              />
              <View>
                <Text style={styles.rowTitle}>Change Password</Text>
                <Text style={styles.rowSub}>Update your account password</Text>
              </View>
            </View>
            <MaterialCommunityIcons
              name={showPasswordBox ? "chevron-up" : "chevron-down"}
              size={20}
              color={COLORS.onSurfaceMuted}
            />
          </Pressable>

          {showPasswordBox && (
            <View style={styles.passwordPanel}>
              <TextInput
                value={currentPass}
                onChangeText={setCurrentPass}
                placeholder="Current password"
                placeholderTextColor={COLORS.onSurfaceMuted}
                secureTextEntry
                style={styles.input}
              />
              <TextInput
                value={newPass}
                onChangeText={setNewPass}
                placeholder="New password (min 8 characters)"
                placeholderTextColor={COLORS.onSurfaceMuted}
                secureTextEntry
                style={styles.input}
              />
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => {
                  setCurrentPass("");
                  setNewPass("");
                  setShowPasswordBox(false);
                }}
              >
                <Text style={styles.secondaryBtnText}>Update Password</Text>
              </Pressable>
            </View>
          )}

          <Pressable style={styles.signOutBtn} onPress={handleSignOut}>
            <MaterialCommunityIcons
              name="logout"
              size={18}
              color={COLORS.onErrorContainer}
            />
            <Text style={styles.signOutText}>Sign Out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
    gap: SPACING.lg,
  },
  headerBlock: { gap: SPACING.xs },
  pageTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: "700",
    color: COLORS.onSurface,
  },
  subtitle: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  profileBanner: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "700",
    color: COLORS.onPrimary,
  },
  profileInfo: { flex: 1, gap: 2 },
  profileName: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  profileEmail: {
    fontSize: FONT_SIZE.labelMd,
    color: COLORS.onSurfaceMuted,
  },
  vehicleBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
  },
  vehicleBadgeText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "600",
    color: COLORS.primary,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: "600",
    color: COLORS.onSurface,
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
  readonlyBox: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    justifyContent: "center",
  },
  readonlyText: {
    fontSize: FONT_SIZE.bodyMd,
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
  rowItem: {
    minHeight: SPACING.touchMin,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.md,
  },
  rowLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  rowTextFlex: { flex: 1 },
  rowTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  rowSub: {
    fontSize: FONT_SIZE.labelMd,
    color: COLORS.onSurfaceVariant,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.outline,
  },
  passwordPanel: {
    gap: SPACING.sm,
    paddingTop: SPACING.xs,
  },
  secondaryBtn: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtnText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: "600",
    color: COLORS.primary,
  },
  signOutBtn: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.errorContainer,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  signOutText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: "600",
    color: COLORS.onErrorContainer,
  },
});
