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
import { useLocalSearchParams, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS, FONT_SIZE } from "../../theme/tokens";
import { COMMUNITY_POSTS } from "../../data/staticData";

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const initialPost =
    COMMUNITY_POSTS.find((p) => p.id === id) || COMMUNITY_POSTS[0];

  const [status, setStatus] = useState(initialPost.status || "Open");
  const [replyText, setReplyText] = useState("");
  const [comments, setComments] = useState(initialPost.comments);

  const isResolved = status === "Resolved";

  const handleAddComment = () => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: "Bilal Ahmed",
        timeAgo: "Just now",
        text: trimmed,
      },
    ]);
    setReplyText("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityLabel="Back to Community"
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={20}
            color={COLORS.onSurface}
          />
        </Pressable>
        <Text style={styles.topTitle}>Post Details</Text>
        <View style={styles.rightSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.postCard}>
          <View style={styles.badgeRow}>
            <View style={styles.typePill}>
              <Text style={styles.typePillText}>{initialPost.type}</Text>
            </View>
            <View
              style={[
                styles.statusPill,
                isResolved ? styles.resolvedPill : styles.openPill,
              ]}
            >
              <Text
                style={[
                  styles.statusPillText,
                  isResolved ? styles.resolvedText : styles.openText,
                ]}
              >
                {status}
              </Text>
            </View>
          </View>

          <Text style={styles.postTitle}>{initialPost.title}</Text>

          <View style={styles.authorRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initialPost.initials}</Text>
            </View>
            <View style={styles.authorInfo}>
              <Text style={styles.authorName}>{initialPost.author}</Text>
              <Text style={styles.authorMeta}>
                {initialPost.location} • Posted {initialPost.timeAgo}
              </Text>
            </View>
          </View>

          <View style={styles.vehiclePill}>
            <MaterialCommunityIcons
              name="car"
              size={16}
              color={COLORS.primary}
            />
            <Text style={styles.vehiclePillText}>
              {initialPost.vehicleLabel}
            </Text>
          </View>

          <Text style={styles.bodyText}>{initialPost.description}</Text>

          {initialPost.photoTitle && (
            <View style={styles.photoCard}>
              <MaterialCommunityIcons
                name="image-outline"
                size={24}
                color={COLORS.onSurfaceVariant}
              />
              <View>
                <Text style={styles.photoTitle}>{initialPost.photoTitle}</Text>
                <Text style={styles.photoSub}>{initialPost.photoSubtitle}</Text>
              </View>
            </View>
          )}

          <View style={styles.actionRow}>
            <Pressable
              style={styles.messageBtn}
              onPress={() => router.push("/chat/chat-usman")}
            >
              <MaterialCommunityIcons
                name="message-text-outline"
                size={18}
                color={COLORS.onPrimary}
              />
              <Text style={styles.messageBtnText}>Message Poster</Text>
            </Pressable>

            {initialPost.canResolve && (
              <Pressable
                style={[styles.resolveBtn, isResolved && styles.resolveBtnDone]}
                onPress={() =>
                  setStatus((prev) => (prev === "Open" ? "Resolved" : "Open"))
                }
              >
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={18}
                  color={
                    isResolved ? COLORS.onSuccessContainer : COLORS.primary
                  }
                />
                <Text
                  style={[
                    styles.resolveBtnText,
                    isResolved && styles.resolveBtnTextDone,
                  ]}
                >
                  {isResolved ? "Resolved" : "Mark as Resolved"}
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        <View style={styles.commentsSection}>
          <Text style={styles.commentsHeading}>
            Replies &amp; Comments ({comments.length})
          </Text>

          <View style={styles.commentsStack}>
            {comments.map((c) => (
              <View key={c.id} style={styles.commentCard}>
                <View style={styles.commentTop}>
                  <Text style={styles.commentAuthor}>{c.author}</Text>
                  <Text style={styles.commentTime}>{c.timeAgo}</Text>
                </View>
                <Text style={styles.commentText}>{c.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.replyBar}>
        <TextInput
          value={replyText}
          onChangeText={setReplyText}
          placeholder="Write a helpful reply..."
          placeholderTextColor={COLORS.onSurfaceMuted}
          style={styles.replyInput}
        />
        <Pressable
          style={styles.sendCircleBtn}
          onPress={handleAddComment}
          accessibilityLabel="Send reply"
        >
          <MaterialCommunityIcons
            name="send"
            size={18}
            color={COLORS.onPrimary}
          />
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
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
  topTitle: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  rightSpacer: { width: SPACING.touchMin },
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: 96,
    gap: SPACING.xl,
  },
  postCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    flexWrap: "wrap",
  },
  typePill: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentContainer,
  },
  typePillText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "600",
    color: COLORS.onAccentContainer,
  },
  statusPill: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  openPill: { backgroundColor: COLORS.successContainer },
  resolvedPill: { backgroundColor: COLORS.surfaceContainer },
  statusPillText: { fontSize: FONT_SIZE.labelSm, fontWeight: "600" },
  openText: { color: COLORS.onSuccessContainer },
  resolvedText: { color: COLORS.onSurfaceVariant },
  postTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: "700",
    color: COLORS.onSurface,
  },
  authorRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "700",
    color: COLORS.primary,
  },
  authorInfo: { flex: 1 },
  authorName: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  authorMeta: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  vehiclePill: {
    alignSelf: "flex-start",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  vehiclePillText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "600",
    color: COLORS.primary,
  },
  bodyText: {
    fontSize: FONT_SIZE.bodyMd,
    lineHeight: 22,
    color: COLORS.onSurfaceVariant,
  },
  photoCard: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  photoTitle: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  photoSub: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  actionRow: {
    flexDirection: "row",
    gap: SPACING.sm,
    paddingTop: SPACING.xs,
    flexWrap: "wrap",
  },
  messageBtn: {
    flex: 1,
    minWidth: 140,
    minHeight: SPACING.touchMin,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
  },
  messageBtnText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.onPrimary,
  },
  resolveBtn: {
    flex: 1,
    minWidth: 140,
    minHeight: SPACING.touchMin,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outlineStrong,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
  },
  resolveBtnDone: {
    backgroundColor: COLORS.successContainer,
    borderColor: COLORS.success,
  },
  resolveBtnText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.primary,
  },
  resolveBtnTextDone: { color: COLORS.onSuccessContainer },
  commentsSection: { gap: SPACING.md },
  commentsHeading: {
    fontSize: FONT_SIZE.titleLg,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  commentsStack: { gap: SPACING.sm },
  commentCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  commentTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  commentAuthor: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  commentTime: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  commentText: {
    fontSize: FONT_SIZE.bodySm,
    lineHeight: 20,
    color: COLORS.onSurfaceVariant,
  },
  replyBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  replyInput: {
    flex: 1,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurface,
  },
  sendCircleBtn: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
