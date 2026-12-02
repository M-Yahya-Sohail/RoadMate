import { useState, useMemo } from "react";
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
import { CONVERSATIONS } from "../../data/staticData";

export default function MessagesInboxScreen() {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");

  const filteredChats = useMemo(() => {
    if (!searchText.trim()) return CONVERSATIONS;
    const q = searchText.toLowerCase();
    return CONVERSATIONS.filter((c) => {
      const hay =
        `${c.recipientName} ${c.contextPreview} ${c.lastMessage}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchText]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerBlock}>
          <Text style={styles.pageTitle}>Messages</Text>

          <View style={styles.searchWrap}>
            <MaterialCommunityIcons
              name="magnify"
              size={20}
              color={COLORS.onSurfaceMuted}
            />
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search chats or spare part posts..."
              placeholderTextColor={COLORS.onSurfaceMuted}
              style={styles.searchInput}
            />
          </View>
        </View>

        <View style={styles.listStack}>
          {filteredChats.map((chat) => {
            const hasUnread = chat.unreadCount > 0;
            return (
              <Pressable
                key={chat.id}
                style={[styles.chatCard, hasUnread && styles.chatCardUnread]}
                onPress={() => router.push(`/chat/${chat.id}`)}
              >
                <View style={styles.avatarWrap}>
                  <View
                    style={[
                      styles.avatar,
                      hasUnread ? styles.avatarUnread : styles.avatarRead,
                    ]}
                  >
                    <Text
                      style={[
                        styles.avatarText,
                        hasUnread
                          ? styles.avatarTextUnread
                          : styles.avatarTextRead,
                      ]}
                    >
                      {chat.initials}
                    </Text>
                  </View>
                  {hasUnread && <View style={styles.onlineDot} />}
                </View>

                <View style={styles.chatContent}>
                  <View style={styles.topRow}>
                    <Text
                      style={[
                        styles.recipientName,
                        hasUnread && styles.recipientUnread,
                      ]}
                    >
                      {chat.recipientName}
                    </Text>
                    <Text
                      style={[
                        styles.timestamp,
                        hasUnread && styles.timestampUnread,
                      ]}
                    >
                      {chat.timestamp}
                    </Text>
                  </View>

                  <View style={styles.contextBadge}>
                    <Text style={styles.contextBadgeText}>
                      {chat.contextPreview}
                    </Text>
                  </View>

                  <View style={styles.bottomRow}>
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.lastMessage,
                        hasUnread && styles.lastMessageUnread,
                      ]}
                    >
                      {chat.lastMessage}
                    </Text>
                    {hasUnread && (
                      <View style={styles.unreadCountBadge}>
                        <Text style={styles.unreadCountText}>
                          {chat.unreadCount}
                        </Text>
                      </View>
                    )}
                  </View>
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
  pageTitle: {
    fontSize: FONT_SIZE.headlineMobile,
    fontWeight: "700",
    color: COLORS.onSurface,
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
  listStack: { gap: SPACING.sm },
  chatCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  chatCardUnread: { borderColor: COLORS.outlineStrong },
  avatarWrap: { position: "relative" },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.full,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarUnread: { backgroundColor: COLORS.primaryContainer },
  avatarRead: { backgroundColor: COLORS.surfaceContainer },
  avatarText: { fontSize: FONT_SIZE.titleMd, fontWeight: "700" },
  avatarTextUnread: { color: COLORS.primary },
  avatarTextRead: { color: COLORS.onSurfaceVariant },
  onlineDot: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.success,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  chatContent: { flex: 1, gap: SPACING.xs },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  recipientName: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "500",
    color: COLORS.onSurface,
  },
  recipientUnread: { fontWeight: "700" },
  timestamp: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  timestampUnread: { color: COLORS.primary, fontWeight: "600" },
  contextBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.accentContainer,
  },
  contextBadgeText: {
    fontSize: FONT_SIZE.labelSm,
    fontWeight: "500",
    color: COLORS.onAccentContainer,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  lastMessage: {
    flex: 1,
    fontSize: FONT_SIZE.bodySm,
    color: COLORS.onSurfaceVariant,
  },
  lastMessageUnread: { color: COLORS.onSurface, fontWeight: "500" },
  unreadCountBadge: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadCountText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.onPrimary,
  },
});
