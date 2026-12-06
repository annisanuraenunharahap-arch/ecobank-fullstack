import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { TIPS } from "../../../src/data/wasteData";
import { colors, shadow } from "../../../src/theme";

export default function TipDetail() {
  const { id } = useLocalSearchParams(); // id dikirim lewat navigasi
  const tip = TIPS.find((t) => t.id === String(id));

  if (!tip) {
    return <View style={s.wrap}><Text>Tips tidak ditemukan</Text></View>;
  }
  return (
    <ScrollView style={s.wrap} contentContainerStyle={{ padding: 20 }}>
      <View style={[s.iconBox, { backgroundColor: tip.warna + "22" }]}>
        <Ionicons name={tip.icon} size={48} color={tip.warna} />
      </View>
      <Text style={s.judul}>{tip.judul}</Text>
      <View style={s.card}>
        <Text style={s.isi}>{tip.isi}</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  iconBox: { width: 96, height: 96, borderRadius: 32, alignSelf: "center",
    alignItems: "center", justifyContent: "center", marginTop: 8 },
  judul: { fontSize: 24, fontWeight: "800", color: colors.text,
    textAlign: "center", marginVertical: 18 },
  card: { backgroundColor: colors.card, borderRadius: 20, padding: 20, ...shadow },
  isi: { fontSize: 16, lineHeight: 26, color: colors.text },
});