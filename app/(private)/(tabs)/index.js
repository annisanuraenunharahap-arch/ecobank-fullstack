import { useEffect, useMemo, useState } from "react";
import { ScrollView, View, Text, Pressable, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import SummaryCard from "../../../src/components/SummaryCard";
import HistoryItem from "../../../src/components/HistoryItem";
import { runDeposit } from "../../../src/depositSlice";
import { signedOut } from "../../../src/authSlice";
import { clearToken } from "../../../src/session";
import { colors, rupiah } from "../../../src/theme";

export default function Home() {
  const router = useRouter();
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const user = useSelector((s) => s.auth.user);
  const { entries, error } = useSelector((s) => s.deposit);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => { dispatch(runDeposit({ method: "GET" })); }, [dispatch]);

  // useMemo: hitung ringkasan hanya saat data berubah
  const ringkas = useMemo(() => {
    const saldo = entries.reduce((a, b) => a + b.total, 0);
    const berat = entries.reduce((a, b) => a + b.weight, 0);
    return { saldo, berat, jumlah: entries.length };
  }, [entries]);

  async function logout() {
    setLeaving(true);
    try { await clearToken(); dispatch(signedOut()); }
    finally { setLeaving(false); }
  }

  return (
    <ScrollView style={s.wrap} contentContainerStyle={{ paddingBottom: 28 }}
      showsVerticalScrollIndicator={false}>
      <View style={[s.hero, { paddingTop: insets.top + 20 }]}>
        <View style={s.circle1} />
        <View style={s.circle2} />
        <Pressable style={[s.logout, { top: insets.top + 14 }]} onPress={logout}
          disabled={leaving} accessibilityLabel="Logout">
          <Ionicons name="log-out-outline" size={24} color="#fff" />
        </Pressable>
        <Text style={s.hai}>Halo, {user?.name} 👋</Text>
        <Text style={s.label}>Saldo Tabungan</Text>
        <Text style={s.saldo}>{rupiah(ringkas.saldo)}</Text>
        <TouchableOpacity style={s.cta} onPress={() => router.navigate("/setor")}>
          <Ionicons name="add" size={20} color={colors.dark} />
          <Text style={s.ctaTxt}>Setor Sampah</Text>
        </TouchableOpacity>
      </View>

      <View style={s.body}>
        <View style={s.row}>
          <SummaryCard label="Total Sampah" nilai={`${ringkas.berat.toFixed(1)} kg`}
            icon="scale" warna="#3B82F6" />
          <View style={{ width: 12 }} />
          <SummaryCard label="Jumlah Setoran" nilai={`${ringkas.jumlah}x`}
            icon="receipt" warna="#F59E0B" />
        </View>

        <View style={s.sectionHead}>
          <Text style={s.section}>Setoran Terakhir</Text>
          <TouchableOpacity onPress={() => router.navigate("/riwayat")}>
            <Text style={s.link}>Lihat semua</Text>
          </TouchableOpacity>
        </View>

        {error ? <Text style={s.err}>{error}</Text> : null}

        {entries.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="leaf-outline" size={40} color={colors.muted} />
            <Text style={s.emptyTxt}>Belum ada setoran. Yuk mulai setor! 🌱</Text>
          </View>
        ) : (
          entries.slice(0, 3).map((item) => <HistoryItem key={item.id} item={item} />)
        )}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  hero: { backgroundColor: colors.dark, paddingHorizontal: 22, paddingBottom: 30,
    borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: "hidden" },
  circle1: { position: "absolute", width: 200, height: 200, borderRadius: 100,
    backgroundColor: "rgba(16,185,129,0.25)", top: -60, right: -50 },
  circle2: { position: "absolute", width: 130, height: 130, borderRadius: 65,
    backgroundColor: "rgba(16,185,129,0.15)", bottom: -40, left: -30 },
  logout: { position: "absolute", right: 18, zIndex: 2, padding: 6 },
  hai: { color: "#A7F3D0", fontSize: 24, fontWeight: "800", marginRight: 40 },
  label: { color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 24 },
  saldo: { color: "#fff", fontSize: 38, fontWeight: "800", marginTop: 4 },
  cta: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start",
    backgroundColor: "#6EE7B7", paddingVertical: 10, paddingHorizontal: 16,
    borderRadius: 999, marginTop: 18 },
  ctaTxt: { color: colors.dark, fontWeight: "800", marginLeft: 4 },
  body: { padding: 16, marginTop: 4 },
  row: { flexDirection: "row" },
  sectionHead: { flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginTop: 24, marginBottom: 12 },
  section: { fontSize: 18, fontWeight: "800", color: colors.text },
  link: { color: colors.primary, fontWeight: "700" },
  err: { color: colors.danger, marginBottom: 8 },
  empty: { alignItems: "center", paddingVertical: 30 },
  emptyTxt: { color: colors.muted, marginTop: 8 },
});