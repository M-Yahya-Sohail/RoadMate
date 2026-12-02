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
import { COLORS, SPACING, RADIUS, FONT_SIZE } from "../theme/tokens";

const POST_TYPES = ["Help", "Looking for Part", "Offering Part"];

export default function CreatePostScreen() {
  const router = useRouter();
  const [postType, setPostType] = useState("Looking for Part");
  const [title, setTitle] = useState("");
  const [vehicleTag, setVehicleTag] = useState("Car • Suzuki Swift 2021");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photoAttached, setPhotoAttached] = useState(false);

  const handlePublish = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <Pressable
          style={styles.closeBtn}
          onPress={() => router.back()}
          accessibilityLabel="Close Create Post"
        >
          <MaterialCommunityIcons
            name="close"
            size={20}
            color={COLORS.onSurface}
          />
        </Pressable>
        <Text style={styles.headerTitle}>Create Post</Text>
        <Pressable style={styles.postHeaderBtn} onPress={handlePublish}>
          <Text style={styles.postHeaderBtnText}>Post</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.fieldGroup}>
          <Text style={styles.sectionLabel}>Post Type</Text>
          <View style={styles.typeChipsRow}>
            {POST_TYPES.map((type) => {
              const active = postType === type;
              return (
                <Pressable
                  key={type}
                  style={[styles.typeChip, active && styles.typeChipActive]}
                  onPress={() => setPostType(type)}
                >
                  <Text
                    style={[
                      styles.typeChipText,
                      active && styles.typeChipTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Title</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Need left side mirror for Honda CG 125"
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Vehicle</Text>
            <View style={styles.iconInputWrap}>
              <MaterialCommunityIcons
                name="car"
                size={20}
                color={COLORS.primary}
              />
              <TextInput
                value={vehicleTag}
                onChangeText={setVehicleTag}
                placeholder="Vehicle type or model"
                placeholderTextColor={COLORS.onSurfaceMuted}
                style={styles.iconInput}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Location / Area</Text>
            <View style={styles.iconInputWrap}>
              <MaterialCommunityIcons
                name="map-marker-outline"
                size={20}
                color={COLORS.onSurfaceMuted}
              />
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="e.g. Gulberg, Lahore"
                placeholderTextColor={COLORS.onSurfaceMuted}
                style={styles.iconInput}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Describe the issue, part fitment, or timing..."
              placeholderTextColor={COLORS.onSurfaceMuted}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={styles.textArea}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Part / Issue Photo (Optional)</Text>
            <Pressable
              style={styles.photoBox}
              onPress={() => setPhotoAttached((prev) => !prev)}
            >
              <MaterialCommunityIcons
                name={
                  photoAttached ? "check-circle-outline" : "camera-plus-outline"
                }
                size={24}
                color={photoAttached ? COLORS.success : COLORS.primary}
              />
              <Text style={styles.photoMainText}>
                {photoAttached
                  ? "Photo selected for post"
                  : "Add a clear photo (optional)"}
              </Text>
              <Text style={styles.photoSubText}>
                Helps others verify part compatibility
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.safetyNoteCard}>
          <MaterialCommunityIcons
            name="shield-alert-outline"
            size={20}
            color={COLORS.onWarningContainer}
          />
          <Text style={styles.safetyNoteText}>
            Meet in safe, public places when exchanging parts. Avoid sharing
            sensitive personal details in public posts.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footerBar}>
        <Pressable style={styles.publishBtn} onPress={handlePublish}>
          <Text style={styles.publishBtnText}>Publish Post</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  headerBar: {
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeBtn: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  postHeaderBtn: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  postHeaderBtnText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.onPrimary,
  },
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: 96,
    gap: SPACING.lg,
  },
  fieldGroup: { gap: SPACING.xs },
  sectionLabel: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  typeChipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  typeChip: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: "center",
    justifyContent: "center",
  },
  typeChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeChipText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurfaceVariant,
  },
  typeChipTextActive: { color: COLORS.onPrimary },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  fieldLabel: {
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
  textArea: {
    minHeight: 112,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    padding: SPACING.md,
    fontSize: FONT_SIZE.bodyMd,
    color: COLORS.onSurface,
  },
  photoBox: {
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.outlineStrong,
    padding: SPACING.lg,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
  },
  photoMainText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.primary,
  },
  photoSubText: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  safetyNoteCard: {
    backgroundColor: COLORS.warningContainer,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.sm,
  },
  safetyNoteText: {
    flex: 1,
    fontSize: FONT_SIZE.bodySm,
    lineHeight: 20,
    color: COLORS.onWarningContainer,
  },
  footerBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  publishBtn: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.xl,
  },
  publishBtnText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: "600",
    color: COLORS.onPrimary,
  },
});
