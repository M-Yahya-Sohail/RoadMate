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
import { CONVERSATIONS } from "../../data/staticData";

export default function ChatConversationScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const activeChat = CONVERSATIONS.find((c) => c.id === id) || CONVERSATIONS[0];

  const [messages, setMessages] = useState(activeChat.messages);
  const [draft, setDraft] = useState("");

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: "me",
        text: trimmed,
        time: "Just now",
      },
    ]);
    setDraft("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => router.back()}
          accessibilityLabel="Back to Messages"
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={20}
            color={COLORS.onSurface}
          />
        </Pressable>

        <View style={styles.headerIdentity}>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>{activeChat.initials}</Text>
          </View>
          <View>
            <Text style={styles.recipientName}>{activeChat.recipientName}</Text>
            <Text style={styles.statusText}>{activeChat.statusText}</Text>
          </View>
        </View>
      </View>

      <Pressable
        style={styles.contextBanner}
        onPress={() => router.push("/post/post-mirror-cg125")}
      >
        <MaterialCommunityIcons
          name="link-variant"
          size={18}
          color={COLORS.primary}
        />
        <Text numberOfLines={1} style={styles.contextText}>
          {activeChat.contextBanner}
        </Text>
        <MaterialCommunityIcons
          name="chevron-right"
          size={18}
          color={COLORS.primary}
        />
      </Pressable>

      <ScrollView
        contentContainerStyle={styles.messagesContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.safetyNotice}>
          <MaterialCommunityIcons
            name="shield-alert-outline"
            size={16}
            color={COLORS.onWarningContainer}
          />
          <Text style={styles.safetyNoticeText}>
            Meet in safe, public spots for part exchanges. RoadMate does not
            process payments or deliveries.
          </Text>
        </View>

        <Text style={styles.dayDivider}>Today</Text>

        {messages.map((msg) => {
          const isMe = msg.sender === "me";
          return (
            <View
              key={msg.id}
              style={[styles.messageRow, isMe ? styles.rowMe : styles.rowThem]}
            >
              <View
                style={[
                  styles.bubble,
                  isMe ? styles.bubbleMe : styles.bubbleThem,
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    isMe ? styles.bubbleTextMe : styles.bubbleTextThem,
                  ]}
                >
                  {msg.text}
                </Text>
              </View>
              <Text
                style={[styles.msgTime, isMe ? styles.timeMe : styles.timeThem]}
              >
                {msg.time}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.composerBar}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Message about part or meetup..."
          placeholderTextColor={COLORS.onSurfaceMuted}
          style={styles.composerInput}
        />
        <Pressable
          style={styles.sendBtn}
          onPress={handleSend}
          accessibilityLabel="Send message"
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
  headerBar: {
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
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
  headerIdentity: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  headerAvatarText: {
    fontSize: FONT_SIZE.labelLg,
    fontWeight: "700",
    color: COLORS.primary,
  },
  recipientName: {
    fontSize: FONT_SIZE.titleMd,
    fontWeight: "600",
    color: COLORS.onSurface,
  },
  statusText: {
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
  },
  contextBanner: {
    backgroundColor: COLORS.primaryContainer,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.sm,
  },
  contextText: {
    flex: 1,
    fontSize: FONT_SIZE.labelMd,
    fontWeight: "500",
    color: COLORS.primary,
  },
  messagesContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
    gap: SPACING.md,
  },
  safetyNotice: {
    backgroundColor: COLORS.warningContainer,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.sm,
  },
  safetyNoticeText: {
    flex: 1,
    fontSize: FONT_SIZE.labelSm,
    lineHeight: 18,
    color: COLORS.onWarningContainer,
  },
  dayDivider: {
    alignSelf: "center",
    fontSize: FONT_SIZE.labelSm,
    color: COLORS.onSurfaceMuted,
    marginVertical: SPACING.xs,
  },
  messageRow: { maxWidth: "82%", gap: 2 },
  rowMe: { alignSelf: "flex-end", alignItems: "flex-end" },
  rowThem: { alignSelf: "flex-start", alignItems: "flex-start" },
  bubble: {
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  bubbleMe: { backgroundColor: COLORS.primary },
  bubbleThem: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  bubbleText: { fontSize: FONT_SIZE.bodyMd, lineHeight: 22 },
  bubbleTextMe: { color: COLORS.onPrimary },
  bubbleTextThem: { color: COLORS.onSurface },
  msgTime: { fontSize: FONT_SIZE.labelSm, color: COLORS.onSurfaceMuted },
  timeMe: { marginRight: SPACING.xs },
  timeThem: { marginLeft: SPACING.xs },
  composerBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  composerInput: {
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
  sendBtn: {
    width: SPACING.touchMin,
    height: SPACING.touchMin,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
