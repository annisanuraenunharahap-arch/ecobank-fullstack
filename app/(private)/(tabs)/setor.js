import { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import ScreenHeader from "../../../src/components/ScreenHeader";
import WasteTypeChip from "../../../src/components/WasteTypeChip";
import { WASTE_TYPES } from "../../../src/data/wasteData";
import { runDeposit } from "../../../src/depositSlice";
import { colors, rupiah, shadow } from "../../../src/theme";
import { pesan } from "../../../src/ui";

export default function Setor() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { busy, error } = useSelector((s) => s.deposit);
  const [jenis, setJenis] = useState(WASTE_TYPES[0]);
  const [berat, setBerat] = useState("");

  const beratNum = parseFloat(berat.replace(",", ".")) || 0;
  const total = Math.round(beratNum * jenis.harga);

  async function simpan() {
    if (beratNum <= 0) return pesan("Oops", "Masukkan berat sampah yang valid.");
    try {
      await dispatch(runDeposit({
        method: "POST",
        data: { waste_type: jenis.id, weight: beratNum },
      })).unwrap();
      setBerat("");
      pesan("Berhasil ✅", `Saldo bertambah ${rupiah(total)}`);
      router.navigate("/riwayat");
    } catch { /* error ditampilkan dari Redux */ }
  }

  return (
    <View style={s.wrap}>
      <ScreenHeader title="Setor Sampah" subtitle="Pilih jenis dan masukkan beratnya" />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={s.judul}>Jenis Sampah</Text>
        <View style={s.grid}>
          {WASTE_TYPES.map((j) => (
            <WasteTypeChip key={j.id} jenis={j} aktif={j.id === jenis.id}
              onPress={() => setJenis(j)} />
          ))}
        </View>

        <Text style={s.judul}>Berat Sampah</Text>
        <View style={s.inputWrap}>
          <TextInput style={s.input} keyboardType="decimal-pad" placeholder="0"
            placeholderTextColor={colors.muted} value={berat} onChangeText={setBerat} />
          <Text style={s.unit}>kg</Text>
        </View>

        <View style={s.estBox}>
          <Text style={s.estLabel}>Estimasi pendapatan</Text>
          <Text style={s.estNilai}>{rupiah(total)}</Text>
        </View>

        <TouchableOpacity style={[s.btn, busy && { opacity: 0.6 }]} onPress={simpan}
          disabled={busy} activeOpacity={0.85}>
          <Ionicons name="checkmark-circle" size={22} color="#fff" />
          <Text style={s.btnTxt}>{busy ? "Menyimpan..." : "Simpan Setoran"}</Text>
        </TouchableOpacity>
        {error ? <Text style={s.err}>{error}</Text> : null}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  judul: { fontWeight: "800", fontSize: 16, marginBottom: 12, color: colors.text },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  inputWrap: { flexDirection: "row", alignItems: "center", backgroundColor: colors.card,
    borderRadius: 18, paddingHorizontal: 18, ...shadow },
  input: { flex: 1, fontSize: 28, fontWeight: "800", color: colors.text, paddingVertical: 14 },
  unit: { fontSize: 18, fontWeight: "700", color: colors.muted },
  estBox: { backgroundColor: colors.soft, borderRadius: 18, padding: 16, marginTop: 16,
    flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  estLabel: { color: colors.dark, fontWeight: "600" },
  estNilai: { color: colors.dark, fontSize: 22, fontWeight: "800" },
  btn: { flexDirection: "row", alignItems: "center", justifyContent: "center",
    backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 18, marginTop: 20 },
  btnTxt: { color: "#fff", fontWeight: "800", fontSize: 16, marginLeft: 8 },
  err: { color: colors.danger, textAlign: "center", marginTop: 12 },
});