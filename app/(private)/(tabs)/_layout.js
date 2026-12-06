import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, shadow } from "../../../src/theme";

const ICONS = { index: "home", setor: "add-circle", riwayat: "time", edukasi: "bulb" };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 64, paddingBottom: 8, paddingTop: 6,
          borderTopWidth: 0, backgroundColor: "#fff", ...shadow,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        tabBarIcon: ({ color, size, focused }) => {
          const base = ICONS[route.name];
          return <Ionicons name={focused ? base : `${base}-outline`}
            size={size + 2} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Beranda" }} />
      <Tabs.Screen name="setor" options={{ title: "Setor" }} />
      <Tabs.Screen name="riwayat" options={{ title: "Riwayat" }} />
      <Tabs.Screen name="edukasi" options={{ title: "Edukasi" }} />
    </Tabs>
  );
}