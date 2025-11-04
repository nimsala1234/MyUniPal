import { Slot, useRouter, useRootNavigation, useRootNavigationState } from 'expo-router';
import { useEffect, useRef } from 'react';
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const router = useRouter();
  const rootNav = useRootNavigation();
  const navState = useRootNavigationState();
  const didRedirect = useRef(false);

  useEffect(() => {
    // 1️⃣ Wait for the root navigator to exist
    if (!rootNav || !navState?.key) return;
    // 2️⃣ Prevent multiple redirects
    if (didRedirect.current) return;
    didRedirect.current = true;
    // 3️⃣ Small timeout to ensure mount completion
    const timer = setTimeout(() => router.replace('/welcome'), 50);
    return () => clearTimeout(timer);
  }, [rootNav, navState?.key]);

  // Show a loader until navigation is ready
  if (!navState?.key) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#001F3F" />
      </View>
    );
  }

  return <Slot />;
}

