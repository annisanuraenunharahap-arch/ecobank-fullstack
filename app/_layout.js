import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "../src/store";
import { signedIn, signedOut } from "../src/authSlice";
import { api } from "../src/api";
import { loadToken, clearToken } from "../src/session";
import { colors } from "../src/theme";

function Navigation() {
  const dispatch = useDispatch();
  const { ready, token } = useSelector((s) => s.auth);

  // Pulihkan sesi saat aplikasi dibuka
  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const saved = await loadToken();
        if (!saved) { if (active) dispatch(signedOut()); return; }
        const user = await api("/api/auth/me", "GET", undefined, saved);
        if (active) dispatch(signedIn({ token: saved, user }));
      } catch {
        try { await clearToken(); } finally {
          if (active) dispatch(signedOut());
        }
      }
    }
    void restore().catch(console.warn);
    return () => { active = false; };
  }, [dispatch]);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: "center", backgroundColor: colors.bg }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!token}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={!!token}>
        <Stack.Screen name="(private)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <StatusBar style="dark" />
      <Navigation />
    </Provider>
  );
}