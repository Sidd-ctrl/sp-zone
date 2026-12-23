import { useFonts } from 'expo-font';
import { DefaultTheme, Stack, ThemeProvider, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';

import { CrashScreen } from '@/components/layout/CrashScreen';
import { OptionSheet } from '@/components/product/OptionSheet';
import { DialogHost } from '@/components/ui/DialogHost';
import { ToastHost } from '@/components/ui/ToastHost';
import { useHydrated } from '@/hooks/useHydrated';
import { useMotion } from '@/hooks/useMotion';
import { useOrderUpdates } from '@/hooks/useOrderUpdates';
import { useNotifications } from '@/store/notifications';
import { useUser } from '@/store/user';
import { colors, fonts } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export const unstable_settings = { anchor: '(tabs)' };

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.bg,
    card: colors.bg,
    text: colors.ink,
    border: colors.line,
  },
};

/** Shown by Expo Router if any screen throws while rendering. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return <CrashScreen message={error.message} onRetry={retry} />;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    [fonts.regular]: require('../../assets/fonts/ZoneSans-Regular.ttf'),
    [fonts.medium]: require('../../assets/fonts/ZoneSans-Medium.ttf'),
    [fonts.semibold]: require('../../assets/fonts/ZoneSans-SemiBold.ttf'),
    [fonts.bold]: require('../../assets/fonts/ZoneSans-Bold.ttf'),
    [fonts.display]: require('../../assets/fonts/ZoneSans-Display.ttf'),
  });
  const hydrated = useHydrated();
  const ready = hydrated && (fontsLoaded || Boolean(fontError));

  useOrderUpdates(ready);

  useEffect(() => {
    if (!ready) return;
    useNotifications.getState().seedOnce();
    SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  if (!ready) return null;

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider value={theme}>
        <View style={styles.root}>
          <StatusBar style="dark" />
          <AppStack />
          <OptionSheet />
          <ToastHost />
          <DialogHost />
        </View>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppStack() {
  const signedIn = useUser((state) => state.signedIn);
  const motion = useMotion();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: motion ? 'slide_from_right' : 'none',
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="search" options={{ animation: motion ? 'fade' : 'none' }} />
        <Stack.Screen name="category/[id]" />
        <Stack.Screen name="collection/[id]" />
        <Stack.Screen name="product/[id]" />
        <Stack.Screen name="bag" />
        <Stack.Screen name="checkout" />
        <Stack.Screen
          name="order-confirmed/[id]"
          options={{ animation: motion ? 'fade_from_bottom' : 'none', gestureEnabled: false }}
        />
        <Stack.Screen name="orders/index" />
        <Stack.Screen name="orders/[id]" />
        <Stack.Screen name="addresses/index" />
        <Stack.Screen name="addresses/edit" />
        <Stack.Screen name="profile-edit" />
        <Stack.Screen name="recent" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="help" />
        <Stack.Screen name="about" />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="login" options={{ animation: 'fade' }} />
      </Stack.Protected>
    </Stack>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.bg } });
