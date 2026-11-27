import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../theme/tokens';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" backgroundColor={COLORS.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="guide/[id]" />
        <Stack.Screen name="post/[id]" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen
          name="create-post"
          options={{ presentation: 'modal' }}
        />
      </Stack>
    </>
  );
}