import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="games/memory-match" options={{ title: 'Memory Match' }} />
      <Stack.Screen name="games/number-challenge" options={{ title: 'Number Challenge' }} />
    </Stack>
  );
}