import { Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { MemoryGameProvider } from '../context/MemoryGameContext';
import { ScoresProvider } from '../context/ScoresContext';
import { NumberGameProvider } from '../context/NumberGameContext';
import { SettingsProvider } from '../context/SettingsContext';

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0B0B1E' }}>
        <ActivityIndicator size="large" color="#7C5CFF" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0B0B1E' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#0B0B1E' },
      }}
    >
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="games/memory-match" options={{ title: 'Memory Match' }} />
        <Stack.Screen name="games/number-challenge" options={{ title: 'Number Challenge' }} />
      </Stack.Protected>

      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <ScoresProvider>
          <MemoryGameProvider>
            <NumberGameProvider>
              <RootNavigator />
            </NumberGameProvider>
          </MemoryGameProvider>
        </ScoresProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}