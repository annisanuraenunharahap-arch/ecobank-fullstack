import { useEffect, useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import ScreenHeader from "../../../src/components/ScreenHeader";
import HistoryItem from "../../../src/components/HistoryItem";
import { runDeposit } from "../../../src/depositSlice";
import { colors } from "../../../src/theme";
import { Btn } from "../../../src/ui";

export default function Riwayat() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { entries, busy, error } = useSelector((s) => s.deposit);
  const [hapusId, setHapusId] = useState(null);

  useEffect(() => { dispatch(runDeposit({ method: "GET" })); }, [dispatch]);

  async function hapus() {
    try {
      await dispatch(runDeposit({ method: "DELETE", id: hapusId })).unwrap();
    } catch { /* error dari Redux */ }
    setHapusId(null);
  }

  return (
    <View style={s.wrap}>
      <ScreenHeader title="Riwayat" subtitle={`${entries.length} setoran tercatat`} />

      {hapusId !== null && (
        <View style={s.confirm}>
          <Text style={s.confirmTxt}>Hapus setoran ini secara permanen?</Text>
          <Btn title="Ya, hapus" variant="danger" onPress={hapus} disabled={busy} />
          <Btn title="Batal" variant="ghost" onPress={() => setHapusId(null)} />
        </View>
      )}

      {error ? <Text style={s.err}>{error}</Text> : null}

      <FlatList
        data={entries}
        keyExtractor={(i) => String(i.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        refreshing={busy}
        onRefresh={() => dispatch(runDeposit({ method: "GET" }))}
        ListEmptyComponent={
          <View style={s.empty}>
            <Ionicons name="file-tray-outline" size={56} color={colors.muted} />
            <Text style={s.kosong}>{busy ? "Memuat..." : "Belum ada setoran."}</Text>
            <Text style={s.kosongSub}>Yuk mulai setor sampahmu! 🌱</Text>
          </View>
        }
        renderItem={({ item }) => (
          <HistoryItem
            item={item}
            onDelete={(id) => setHapusId(id)}
            onEdit={(id) => router.push({ pathname: "/edit/[id]", params: { id: String(id) } })}
          />
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  confirm: { marginHorizontal: 16, padding: 16, backgroundColor: "#fff", borderRadius: 18, gap: 8 },
  confirmTxt: { fontWeight: "700", color: colors.text, textAlign: "center" },
  err: { color: colors.danger, textAlign: "center", marginTop: 8 },
  empty: { alignItems: "center", marginTop: 60 },
  kosong: { fontWeight: "700", fontSize: 16, color: colors.text, marginTop: 12 },
  kosongSub: { color: colors.muted, marginTop: 4 },
});