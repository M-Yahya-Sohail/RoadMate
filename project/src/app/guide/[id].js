import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONT_SIZE } from '../../theme/tokens';
import { GUIDES } from '../../data/staticData';

export default function GuideDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const initialGuide = GUIDES.find((g) => g.id === id) || GUIDES[0];

  const [isSaved, setIsSaved] = useState(initialGuide.savedOffline);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityLabel="Back to Guides"
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={20}
            color={COLORS.onSurface}
          />
        </Pressable>

        <View style={styles.topActions}>
          {isSaved && (
            <View style={styles.offlineBadge}>
              <MaterialCommunityIcons
                name="check-decagram"
                size={14}
                color={COLORS.onSuccessContainer}
              />
              <Text style={styles.offlineBadgeText}>Offline Available</Text>
            </View>
          )}

          <Pressable
            style={[styles.savedChip, !isSaved && styles.unsavedChip]}
            onPress={() => setIsSaved((prev) => !prev)}
          >
            <MaterialCommunityIcons
              name={isSaved ? 'bookmark-check' : 'bookmark-plus-outline'}
              size={18}
              color={isSaved ? COLORS.primary : COLORS.onSurfaceVariant}
            />
            <Text
              style={[
                styles.savedChipText,
                !isSaved && styles.unsavedChipText,
              ]}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.guideHeader}>
          <View style={styles.tagRow}>
            <View style={styles.primaryTag}>
              <Text style={styles.primaryTagText}>{initialGuide.vehicleTag}</Text>
            </View>
            <View style={styles.accentTag}>
              <Text style={styles.accentTagText}>{initialGuide.category}</Text>
            </View>
          </View>
          <Text style={styles.guideTitle}>{initialGuide.title}</Text>
          <Text style={styles.metaLine}>
            {initialGuide.readTime} • {initialGuide.level} •{' '}
            {initialGuide.steps.length} steps
          </Text>
        </View>

        <View style={styles.warningCard}>
          <MaterialCommunityIcons
            name="shield-alert-outline"
            size={22}
            color={COLORS.onErrorContainer}
          />
          <View style={styles.warningTextCol}>
            <Text style={styles.warningTitle}>Safety Warning</Text>
            <Text style={styles.warningBody}>{initialGuide.safetyWarning}</Text>
          </View>
        </View>

        <View style={styles.diagramCard}>
          <View style={styles.diagramHeader}>
            <Text style={styles.diagramTitle}>{initialGuide.diagramTitle}</Text>
            <Text style={styles.diagramNote}>{initialGuide.diagramNote}</Text>
          </View>
          <View style={styles.diagramPlaceholder}>
            <MaterialCommunityIcons
              name="star-circle-outline"
              size={34}
              color={COLORS.primary}
            />
            <Text style={styles.diagramHint}>
              Visual guide aid ({initialGuide.category})
            </Text>
          </View>
        </View>

        <View style={styles.stepsSection}>
          <Text style={styles.sectionTitle}>Step-by-Step Instructions</Text>
          <View style={styles.stepsStack}>
            {initialGuide.steps.map((s) => (
              <View key={s.step} style={styles.stepCard}>
                <View style={styles.stepNumCircle}>
                  <Text style={styles.stepNumText}>{s.step}</Text>
                </View>
                <View style={styles.stepTextCol}>
                  <Text style={styles.stepTitle}>{s.title}</Text>
                  <Text style={styles.stepDetail}>{s.detail}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable
          style={styles.bottomBtn}
          onPress={() => setIsSaved((prev) => !prev)}
        >
          <MaterialCommunityIcons
            name={isSaved ? 'check-decagram' : 'bookmark-plus-outline'}
            size={20}
            color={isSaved ? COLORS.success : COLORS.primary}
          />
          <Text style={styles.bottomBtnText}>
            {isSaved ? 'Saved Offline • Remove' : 'Save for Offline Use'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  topBar: {
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  backBtn: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexWrap: 'wrap',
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
  savedChip: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  unsavedChip: {
    backgroundColor: COLORS.surfaceContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  savedChipText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '600',
    color: COLORS.primary,
  },
  unsavedChipText: { color: COLORS.onSurfaceVariant },
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: 96,
    gap: SPACING.xl,
  },
  guideHeader: { gap: SPACING.sm },
  tagRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  primaryTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
  },
  primaryTagText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: '600',
    color: COLORS.primary,
  },
  accentTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentContainer,
  },
  accentTagText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: '600',
    color: COLORS.onAccentContainer,
  },
  guideTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  metaLine: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceMuted,
  },
  warningCard: {
    backgroundColor: COLORS.errorContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  warningTextCol: { flex: 1, gap: SPACING.xs },
  warningTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: '600',
    color: COLORS.onErrorContainer,
  },
  warningBody: {
    fontSize: FONT_SIZE.bodySm,
    lineHeight: 20,
    color: COLORS.onErrorContainer,
  },
  diagramCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  diagramHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  diagramTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  diagramNote: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  diagramPlaceholder: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: 8,
    paddingVertical: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  diagramHint: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceVariant,
  },
  stepsSection: { gap: SPACING.md },
  sectionTitle: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  stepsStack: { gap: SPACING.md },
  stepCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  stepNumCircle: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: '700',
    color: COLORS.onPrimary,
  },
  stepTextCol: { flex: 1, gap: SPACING.xs },
  stepTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  stepDetail: {
    fontSize: FONT_SIZE.bodyMd,
    lineHeight: 22,
    color: COLORS.onSurfaceVariant,
  },
  bottomBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  bottomBtn: {
    height: SPACING.controlHeight,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    paddingHorizontal: SPACING.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  bottomBtnText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: '600',
    color: COLORS.primary,
  },
});