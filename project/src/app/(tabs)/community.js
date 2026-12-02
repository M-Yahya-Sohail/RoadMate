import { useState, useMemo } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING, RADIUS, FONT_SIZE } from "../../theme/tokens";
import { COMMUNITY_POSTS } from "../../data/staticData";

const FEED_FILTERS = ["All", "Help", "Looking for Part", "Offering Part"];

export default function CommunityFeedScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredPosts = useMemo(() => {
    if (selectedFilter === "All") return COMMUNITY_POSTS;
    return COMMUNITY_POSTS.filter((p) => p.type === selectedFilter);
  }, [selectedFilter]);

  const getTypeStyle = (type) => {
    if (type === "Looking for Part") {
      return {
        bg: COLORS.accentContainer,
        fg: COLORS.onAccentContainer,
      };
    }
    if (type === "Offering Part") {
      return {
        bg: COLORS.successContainer,
        fg: COLORS.onSuccessContainer,
      };
    }
    return {
      bg: COLORS.infoContainer,
      fg: COLORS.onInfoContainer,
    };
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerBlock}>
          <View style={styles.topBar}>
            <View>
              <Text style={styles.pageTitle}>Community &amp; Parts</Text>
              <Text style={styles.subtitle}>
                Help &amp; spare-part requests nearby
              </Text>
            </View>
            <Pressable
              style={styles.newPostBtn}
              onPress={() => router.push("/create-post")}
            >
              <MaterialCommunityIcons
                name="plus"
                size={18}
                color={COLORS.onPrimary}
              />
              <Text style={styles.newPostText}>New Post</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {FEED_FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <Pressable
                  key={filter}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                  onPress={() => setSelectedFilter(filter)}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      active && styles.filterChipTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.postsStack}>
          {filteredPosts.map((post) => {
            const typeColors = getTypeStyle(post.type);
            return (
              <Pressable
                key={post.id}
                style={styles.postCard}
                onPress={() => router.push(`/post/${post.id}`)}
              >
                <View style={styles.badgeRow}>
                  <View
                    style={[
                      styles.typeBadge,
                      { backgroundColor: typeColors.bg },
                    ]}
                  >
                    <Text
                      style={[styles.typeBadgeText, { color: typeColors.fg }]}
                    >
                      {post.type}
                    </Text>
                  </View>
                  {post.status && (
                    <View style={styles.openBadge}>
                      <Text style={styles.openBadgeText}>{post.status}</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.postTitle}>{post.title}</Text>
                <Text style={styles.postExcerpt}>{post.excerpt}</Text>

                <View style={styles.authorRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{post.initials}</Text>
                  </View>
                  <View style={styles.authorMeta}>
                    <Text style={styles.authorName}>{post.author}</Text>
                    <Text style={styles.locationTime}>
                      {post.location} • {post.timeAgo}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <View style={styles.repliesWrap}>
                    <MaterialCommunityIcons
                      name="comment-outline"
                      size={16}
                      color={COLORS.onSurfaceMuted}
                    />
                    <Text style={styles.repliesText}>
                      {post.repliesCount} replies
                    </Text>
                  </View>
                  <Text style={styles.viewThreadText}>View thread →</Text>
                </View>
              </Pressable>
            );
          })}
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
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  pageTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: "700",
    color: COLORS.onSurface,
  },
  subtitle: {
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  newPostBtn: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  newPostText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.onPrimary,
  },
  filterRow: { gap: SPACING.sm },
  filterChip: {
    minHeight: SPACING.touchMin,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: "center",
    justifyContent: "center",
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurfaceVariant,
  },
  filterChipTextActive: { color: COLORS.onPrimary },
  postsStack: { gap: SPACING.md },
  postCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    flexWrap: "wrap",
  },
  typeBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  typeBadgeText: { fontSize: FONT_SIZE.labelSm, fontWeight: "600" },
  openBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.successContainer,
  },
  openBadgeText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "600",
    color: COLORS.onSuccessContainer,
  },
  postTitle: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  postExcerpt: {
    fontSize: FONT_SIZE.bodySm,
    lineHeight: 20,
    color: COLORS.onSurfaceVariant,
  },
  authorRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "700",
    color: COLORS.primary,
  },
  authorMeta: { flex: 1 },
  authorName: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.onSurface,
  },
  locationTime: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingTop: SPACING.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  repliesWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  repliesText: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  viewThreadText: {
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "600",
    color: COLORS.primary,
  },
});
