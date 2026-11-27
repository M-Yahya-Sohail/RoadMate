import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../theme/tokens';
import {
  DEMO_USER,
  PROBLEM_CATEGORIES,
  GUIDES,
} from '../../data/staticData';

const VEHICLE_PRESETS = [
  { type: 'Car', model: 'Suzuki Swift 2021', icon: 'car' },
  { type: 'Motorcycle', model: 'Honda CG 125', icon: 'motorbike' },
];

export default function HomeDashboardScreen() {
  const router = useRouter();
  const [vehicleIndex, setVehicleIndex] = useState(0);
  const activeVehicle = VEHICLE_PRESETS[vehicleIndex];
  const offlineGuides = GUIDES.filter((g) => g.savedOffline);

  const cycleVehicle = () => {
    setVehicleIndex((prev) => (prev + 1) % VEHICLE_PRESETS.length);
  };

  const getToneColors = (tone) => {
    if (tone === 'accent') {
      return {
        bg: COLORS.accentContainer,
        fg: COLORS.onAccentContainer,
      };
    }
    if (tone === 'warning') {
      return {
        bg: COLORS.warningContainer,
        fg: COLORS.onWarningContainer,
      };
    }
    return {
      bg: COLORS.primaryContainer,
      fg: COLORS.primary,
    };
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerBlock}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.greeting}>Good morning, {DEMO_USER.name}</Text>
              <Text style={styles.pageTitle}>Roadside Assistant</Text>
            </View>
            <View style={styles.offlineBadge}>
              <MaterialCommunityIcons
                name="check-decagram"
                size={14}
                color={COLORS.onSuccessContainer}
              />
              <Text style={styles.offlineBadgeText}>Offline Ready</Text>
            </View>
          </View>

          <Pressable style={styles.vehicleChip} onPress={cycleVehicle}>
            <MaterialCommunityIcons
              name={activeVehicle.icon}
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.vehicleChipText}>
              {activeVehicle.type} • {activeVehicle.model}
            </Text>
            <MaterialCommunityIcons
              name="swap-horizontal"
              size={18}
              color={COLORS.onSurfaceMuted}
            />
          </Pressable>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>What happened?</Text>
            <Pressable onPress={() => router.push('/(tabs)/guides')}>
              <Text style={styles.sectionLink}>All guides</Text>
            </Pressable>
          </View>

          <View style={styles.categoryGrid}>
            {PROBLEM_CATEGORIES.map((item) => {
              const tone = getToneColors(item.tone);
              return (
                <Pressable
                  key={item.id}
                  style={styles.categoryTile}
                  onPress={() => router.push('/(tabs)/guides')}
                >
                  <View style={[styles.categoryIconBox, { backgroundColor: tone.bg }]}>
                    <MaterialCommunityIcons
                      name={item.icon}
                      size={22}
                      color={tone.fg}
                    />
                  </View>
                  <View style={styles.categoryTextCol}>
                    <Text style={styles.categoryTitle}>{item.title}</Text>
                    <Text style={styles.categoryCount}>{item.countLabel}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Essential Offline Guides</Text>
            <Text style={styles.sectionMeta}>
              {offlineGuides.length} saved
            </Text>
          </View>

          <View style={styles.listStack}>
            {offlineGuides.map((guide) => (
              <Pressable
                key={guide.id}
                style={styles.guideCard}
                onPress={() => router.push(`/guide/${guide.id}`)}
              >
                <View style={styles.guideLeft}>
                  <View style={styles.guideMetaRow}>
                    <View style={styles.savedPill}>
                      <MaterialCommunityIcons
                        name="check-decagram"
                        size={13}
                        color={COLORS.onSuccessContainer}
                      />
                      <Text style={styles.savedPillText}>Saved Offline</Text>
                    </View>
                    <Text style={styles.readTimeText}>{guide.readTime}</Text>
                  </View>
                  <Text style={styles.guideTitle}>{guide.title}</Text>
                  <Text style={styles.guideSummary}>{guide.summary}</Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={COLORS.onSurfaceMuted}
                />
              </Pressable>
            ))}
          </View>
        </View>

        <Pressable
          style={styles.communityStrip}
          onPress={() => router.push('/(tabs)/community')}
        >
          <View style={styles.communityLeft}>
            <View style={styles.communityIconBox}>
              <MaterialCommunityIcons
                name="forum"
                size={20}
                color={COLORS.onInfoContainer}
              />
            </View>
            <View style={styles.communityTextCol}>
              <Text style={styles.communityTitle}>Community &amp; Spare Parts</Text>
              <Text style={styles.communitySubtitle}>
                3 open posts in Lahore • 2 offering parts
              </Text>
            </View>
          </View>
          <MaterialCommunityIcons
            name="arrow-right"
            size={20}
            color={COLORS.primary}
          />
        </Pressable>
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
    gap: SPACING.xl,
  },
  headerBlock: { gap: SPACING.md },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  greeting: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  pageTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.successContainer,
  },
  offlineBadgeText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: '600',
    color: COLORS.onSuccessContainer,
  },
  vehicleChip: {
    alignSelf: 'flex-start',
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  vehicleChipText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '600',
    color: COLORS.primary,
  },
  section: { gap: SPACING.md },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  sectionLink: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '500',
    color: COLORS.primary,
  },
  sectionMeta: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: SPACING.md,
  },
  categoryTile: {
    width: '48.3%',
    minHeight: 68,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  categoryIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTextCol: { flex: 1 },
  categoryTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  categoryCount: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  listStack: { gap: SPACING.md },
  guideCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  guideLeft: { flex: 1, gap: SPACING.xs },
  guideMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  savedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.successContainer,
  },
  savedPillText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: '600',
    color: COLORS.onSuccessContainer,
  },
  readTimeText: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  guideTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  guideSummary: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  communityStrip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  communityLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  communityIconBox: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.infoContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  communityTextCol: { flex: 1, gap: 2 },
  communityTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  communitySubtitle: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
});