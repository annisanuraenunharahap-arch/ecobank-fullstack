import { useState } from "react";
import {
  View, TextInput, Pressable, Text, StyleSheet, Alert, Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, shadow } from "./theme";

// Alert yang jalan di HP dan browser
export const pesan = (judul, isi) => {
  if (Platform.OS === "web") window.alert(`${judul}\n${isi}`);
  else Alert.alert(judul, isi);
};

export function Password({ value, onChange, label = "Password" }) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.inputRow}>
      <TextInput
        style={[styles.inputInner, { flex: 1 }]}
        value={value}
        onChangeText={onChange}
        placeholder={label}
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        secureTextEntry={!visible}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={visible ? "Sembunyikan password" : "Lihat password"}
        onPress={() => setVisible(!visible)}
      >
        <Ionicons name={visible ? "eye-off" : "eye"} size={22} color={colors.muted} />
      </Pressable>
    </View>
  );
}

export function Btn({ title, onPress, disabled, variant = "primary" }) {
  const bg = variant === "danger" ? colors.danger
    : variant === "ghost" ? "transparent" : colors.primary;
  const fg = variant === "ghost" ? colors.primary : "#fff";
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, { backgroundColor: bg, opacity: disabled ? 0.5 : 1 }]}
    >
      <Text style={[styles.btnTxt, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 14, backgroundColor: colors.bg, justifyContent: "center" },
  logo: { alignSelf: "center", width: 72, height: 72, borderRadius: 24,
    backgroundColor: colors.soft, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "800", color: colors.text, textAlign: "center" },
  sub: { color: colors.muted, textAlign: "center", marginBottom: 8 },
  input: { backgroundColor: colors.card, borderRadius: 14, padding: 14, fontSize: 16,
    color: colors.text, ...shadow },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 10,
    backgroundColor: colors.card, borderRadius: 14, paddingHorizontal: 14, ...shadow },
  inputInner: { paddingVertical: 14, fontSize: 16, color: colors.text },
  btn: { paddingVertical: 15, borderRadius: 14, alignItems: "center" },
  btnTxt: { fontWeight: "800", fontSize: 16 },
  error: { color: colors.danger, textAlign: "center" },
  link: { color: colors.primary, fontWeight: "700", textAlign: "center", marginTop: 6 },
});