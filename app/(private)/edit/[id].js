import { useEffect, useState } from "react";
import { ScrollView, View, Text, TextInput, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import WasteTypeChip from "../../../src/components/WasteTypeChip";
import { WASTE_TYPES } from "../../../src/data/wasteData";
import { runDeposit } from "../../../src/depositSlice";
import { colors, rupiah, shadow } from "../../../src/theme";
import { Btn, styles as ui } from "../../../src/ui";

export default function Edit() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();
  const { entries, busy, error } = useSelector((s) => s.deposit);
  const entry = entries.find((e) => e.id === Number(id));

  useEffect(() => { dispatch(runDeposit({ method: "GET" })); }, [dispatch]);

  if (!entry) {
    return (
      <View style={[ui.page, { justifyContent: "flex-start" }]}>
        <Text>{busy ? "Memuat..." : error || "Setoran tidak ditemukan"}</Text>
      </View>
    );
  }
  return <EditForm key={entry.id} entry={entry} />;
}

function EditForm({ entry }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { busy, error } = useSelector((s) => s.deposit);
  const [jenis, setJenis] = useState(
    WASTE_TYPES.find((j) => j.id === entry.waste_type) || WASTE_TYPES[0]
  );
  const [berat, setBerat] = useState(String(entry.weight));

  const beratNum = parseFloat(berat.replace(",", ".")) || 0;
  const total = Math.round(beratNum * jenis.harga);

  async function save() {
    try {
      await dispatch(runDeposit({
        method: "PUT", id: entry.id,
        data: { waste_type: jenis.id, weight: beratNum },
      })).unwrap();
      router.back();
    } catch { /* error dari Redux */ }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
      <Text style={s.judul}>Jenis Sampah</Text>
      <View style={s.grid}>
        {WASTE_TYPES.map((j) => (
          <WasteTypeChip key={j.id} jenis={j} aktif={j.id === jenis.id}
            onPress={() => setJenis(j)} />
        ))}
      </View>
      <Text style={s.judul}>Berat (kg)</Text>
      <TextInput style={s.input} keyboardType="decimal-pad" value={berat}
        onChangeText={setBerat} />
      <Text style={s.est}>Estimasi: {rupiah(total)}</Text>
      <Btn title={busy ? "Menyimpan..." : "Simpan Perubahan"} onPress={save}
        disabled={busy || beratNum <= 0} />
      {error ? <Text style={ui.error}>{error}</Text> : null}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  judul: { fontWeight: "800", fontSize: 16, marginBottom: 12, color: colors.text },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  input: { backgroundColor: colors.card, borderRadius: 18, padding: 16, fontSize: 24,
    fontWeight: "800", color: colors.text, ...shadow },
  est: { marginVertical: 14, fontSize: 18, fontWeight: "700", color: colors.primary },
});