import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LanguageProvider } from '../contexts/LanguageContext';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1A1A1B' },
          headerTintColor: '#D7DADC',
          contentStyle: { backgroundColor: '#1A1A1B' },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="post/[id]" options={{ headerBackTitle: 'Back' }} />
        <Stack.Screen name="t/[name]" options={{ headerBackTitle: 'Back' }} />
      </Stack>
    </LanguageProvider>
  );
}
