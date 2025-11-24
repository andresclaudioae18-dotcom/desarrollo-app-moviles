import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
<<<<<<< HEAD
import React, { useEffect } from 'react';
=======
import 'react-native-reanimated';
>>>>>>> 006c0b48daaf63cb9153b5a9a02192a880686672

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider } from '@/context/AuthContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

<<<<<<< HEAD
  useEffect(() => {
    // Import reanimated at runtime to avoid native-module evaluation during route discovery
    import('react-native-reanimated').catch(() => {
      // ignore
    });
  }, []);

=======
>>>>>>> 006c0b48daaf63cb9153b5a9a02192a880686672
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="auto" />
      </AuthProvider>
    </ThemeProvider>
  );
}
