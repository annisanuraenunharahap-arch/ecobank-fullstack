import { Stack } from "expo-router";
import { colors } from "../../src/theme";

export const unstable_settings = { initialRouteName: "(tabs)" };

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: "Kembali",
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: "700" },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="edit/[id]" options={{ title: "Edit Setoran" }} />
      <Stack.Screen name="tips/[id]" options={{ title: "Detail Tips" }} />
    </Stack>
  );
}