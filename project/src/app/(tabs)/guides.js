import { useState, useMemo, useEffect } from "react";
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
import { GUIDES } from "../../data/staticData";
import {
  getSavedGuideIds,
  toggleSavedGuideId,
} from "../../utils/offlineStorage";

const FILTER_CHIPS = ["All", "Car", "Motorcycle", "Tyre", "Battery", "Engine"];

export default function GuidesListScreen() {
  const router = useRouter();
  const [guides, setGuides] = useState(GUIDES);
  const [searchQuery, setSearchQuery] = useState("");
  const [tabMode, setTabMode] = useState("all"); // 'all' | 'saved'
  const [selectedChip, setSelectedChip] = useState("All");

  useEffect(() => {
    let active = true;
    getSavedGuideIds().then((ids) => {
      if (active) {
        setGuides(
          GUIDES.map((g) => ({
            ...g,
            savedOffline: ids.includes(g.id),
          })),
        );
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleSaveOffline = async (id) => {
    const updatedIds = await toggleSavedGuideId(id);
    setGuides((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, savedOffline: updatedIds.includes(id) } : g,
      ),
    );
  };

  const savedCount = guides.filter((g) => g.savedOffline).length;

  const filteredGuides = useMemo(() => {
    return guides.filter((g) => {
      if (tabMode === "saved" && !g.savedOffline) return false;

      if (selectedChip === "Car" || selectedChip === "Motorcycle") {
        const matchesVehicle =
          g.vehicleType === selectedChip ||
          g.vehicleTag.toLowerCase().includes(selectedChip.toLowerCase());
        if (!matchesVehicle) return false;
      } else if (selectedChip !== "All") {
        if (g.category.toLowerCase() !== selectedChip.toLowerCase())
          return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${g.title} ${g.summary} ${g.category} ${g.vehicleTag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [guides, tabMode, selectedChip, searchQuery]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.pageTitle}>Roadside Guides</Text>
            <View style={styles.offlinePill}>
              <MaterialCommunityIcons
                name="check-decagram"
                size={14}
                color={COLORS.onSuccessContainer}
              />
              <Text style={styles.offlinePillText}>{savedCount} Offline</Text>
            </View>
          </View>

          <View style={styles.searchWrap}>
            <MaterialCommunityIcons
              name="magnify"
              size={20}
              color={COLORS.onSurfaceMuted}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search tyre, battery, overheating..."
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.searchInput}
            />
          </View>

          <View style={styles.segmentedBox}>
            <Pressable
              style={[
                styles.segmentBtn,
                tabMode === "all" && styles.segmentBtnActive,
              ]}
              onPress={() => setTabMode("all")}
            >
              <Text
                style={[
                  styles.segmentText,
                  tabMode === "all" && styles.segmentTextActive,
                ]}
              >
                All Guides
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.segmentBtn,
                tabMode === "saved" && styles.segmentBtnActive,
              ]}
              onPress={() => setTabMode("saved")}
            >
              <Text
                style={[
                  styles.segmentText,
                  tabMode === "saved" && styles.segmentTextActive,
                ]}
              >
                Saved / Offline
              </Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            {FILTER_CHIPS.map((chip) => {
              const active = selectedChip === chip;
              return (
                <Pressable
                  key={chip}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setSelectedChip(chip)}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {chip}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.cardsStack}>
          {filteredGuides.map((guide) => (
            <View key={guide.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Pressable
                  style={styles.cardMainPressable}
                  onPress={() => router.push(`/guide/${guide.id}`)}
                >
                  <View style={styles.badgeRow}>
                    <View
                      style={[
                        styles.tagPill,
                        guide.vehicleType === "Motorcycle"
                          ? styles.tagAccent
                          : styles.tagPrimary,
                      ]}
                    >
                      <Text
                        style={[
                          styles.tagText,
                          guide.vehicleType === "Motorcycle"
                            ? styles.tagTextAccent
                            : styles.tagTextPrimary,
                        ]}
                      >
                        {guide.vehicleTag}
                      </Text>
                    </View>
                    <Text style={styles.metaTime}>{guide.readTime}</Text>
                  </View>

                  <Text style={styles.cardTitle}>{guide.title}</Text>
                  <Text style={styles.cardSummary}>{guide.summary}</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.bookmarkBtn,
                    guide.savedOffline
                      ? styles.bookmarkSaved
                      : styles.bookmarkUnsaved,
                  ]}
                  onPress={() => toggleSaveOffline(guide.id)}
                  accessibilityLabel={
                    guide.savedOffline ? "Saved offline" : "Save offline"
                  }
                >
                  <MaterialCommunityIcons
                    name={
                      guide.savedOffline
                        ? "bookmark-check"
                        : "bookmark-plus-outline"
                    }
                    size={20}
                    color={
                      guide.savedOffline
                        ? COLORS.onSuccessContainer
                        : COLORS.onSurfaceVariant
                    }
                  />
                </Pressable>
              </View>

              <View style={styles.cardFooter}>
                {guide.savedOffline ? (
                  <View style={styles.footerSavedWrap}>
                    <MaterialCommunityIcons
                      name="check-decagram"
                      size={14}
                      color={COLORS.success}
                    />
                    <Text style={styles.footerSavedText}>Saved Offline</Text>
                  </View>
                ) : (
                  <Text style={styles.footerPrompt}>Save for offline use</Text>
                )}

                <Pressable
                  style={styles.readStepsBtn}
                  onPress={() => router.push(`/guide/${guide.id}`)}
                >
                  <Text style={styles.readStepsText}>Read steps</Text>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={16}
                    color={COLORS.primary}
                  />
                </Pressable>
              </View>
            </View>
          ))}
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
  headerBlock: { gap: SPACING.md },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pageTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: "700",
    color: COLORS.onSurface,
  },
  offlinePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.successContainer,
  },
  offlinePillText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "600",
    color: COLORS.onSuccessContainer,
  },
  searchWrap: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: SPACING.md,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: SPACING.sm,
    fontSize: FONT_SIZE.bodyMd,
    color: COLORS.onSurface,
  },
  segmentedBox: {
    flexDirection: "row",
    gap: SPACING.xs,
    padding: SPACING.xs,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  segmentBtn: {
    flex: 1,
    minHeight: SPACING.touchMin,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  segmentBtnActive: { backgroundColor: COLORS.primary },
  segmentText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurfaceVariant,
  },
  segmentTextActive: { color: COLORS.onPrimary, fontWeight: "600" },
  chipsRow: { gap: SPACING.sm },
  chip: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: "center",
    justifyContent: "center",
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurfaceVariant,
  },
  chipTextActive: { color: COLORS.onPrimary },
  cardsStack: { gap: SPACING.md },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  cardMainPressable: { flex: 1, gap: SPACING.xs },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    flexWrap: "wrap",
  },
  tagPill: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  tagPrimary: { backgroundColor: COLORS.primaryContainer },
  tagAccent: { backgroundColor: COLORS.accentContainer },
  tagText: { fontSize: FONT_SIZE.labelSm, fontWeight: "600" },
  tagTextPrimary: { color: COLORS.primary },
  tagTextAccent: { color: COLORS.onAccentContainer },
  metaTime: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  cardTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  cardSummary: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  bookmarkBtn: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
  },
  bookmarkSaved: { backgroundColor: COLORS.successContainer },
  bookmarkUnsaved: {
    backgroundColor: COLORS.surfaceContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingTop: SPACING.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerSavedWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  footerSavedText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "600",
    color: COLORS.success,
  },
  footerPrompt: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  readStepsBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    minHeight: 36,
  },
  readStepsText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.primary,
  },
});
