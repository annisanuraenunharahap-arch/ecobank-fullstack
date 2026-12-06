import { ScrollView, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import ScreenHeader from "../../../src/components/ScreenHeader";
import TipCard from "../../../src/components/TipCard";
import { TIPS } from "../../../src/data/wasteData";
import { colors } from "../../../src/theme";

export default function Edukasi() {
  const router = useRouter();
  return (
    <View style={s.wrap}>
      <ScreenHeader title="Edukasi" subtitle="Tips memilah & mengelola sampah" />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}>
        {TIPS.map((t) => (
          <TipCard key={t.id} tip={t}
            onPress={() => router.push({ pathname: "/tips/[id]", params: { id: t.id } })} />
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({ wrap: { flex: 1, backgroundColor: colors.bg } });