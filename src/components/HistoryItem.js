import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WASTE_TYPES } from "../data/wasteData";
import { colors, rupiah, shadow } from "../theme";

// Props: item (data dari server), onDelete, onEdit (opsional)
export default function HistoryItem({ item, onDelete, onEdit }) {
  const jenis = WASTE_TYPES.find((j) => j.id === item.waste_type) ||
    { nama: item.waste_type, icon: "leaf", warna: colors.primary };
  const tgl = new Date(item.deposit_date + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <View style={s.row}>
      <View style={[s.iconBox, { backgroundColor: jenis.warna + "22" }]}>
        <Ionicons name={jenis.icon} size={22} color={jenis.warna} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.nama}>{jenis.nama}</Text>
        <Text style={s.tgl}>{item.weight} kg · {tgl}</Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={s.rp}>+{rupiah(item.total)}</Text>
        {(onEdit || onDelete) && (
          <View style={s.aksi}>
            {onEdit && (
              <TouchableOpacity onPress={() => onEdit(item.id)} hitSlop={10}>
                <Ionicons name="create-outline" size={19} color={colors.primary} />
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity onPress={() => onDelete(item.id)} hitSlop={10}>
                <Ionicons name="trash-outline" size={19} color={colors.danger} />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", backgroundColor: colors.card,
    padding: 14, borderRadius: 18, marginBottom: 12, ...shadow },
  iconBox: { width: 46, height: 46, borderRadius: 16, alignItems: "center",
    justifyContent: "center", marginRight: 12 },
  nama: { fontWeight: "700", color: colors.text, fontSize: 15 },
  tgl: { fontSize: 12, color: colors.muted, marginTop: 2 },
  rp: { color: colors.primary, fontWeight: "800", fontSize: 15 },
  aksi: { flexDirection: "row", gap: 14, marginTop: 8 },
});