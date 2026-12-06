import { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { api } from "../../src/api";
import { colors } from "../../src/theme";
import { Password, Btn, styles, pesan } from "../../src/ui";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function register() {
    if (!name.trim() || !email.trim() || password.length < 8 ||
        password !== confirm) {
      setError("Lengkapi data dan samakan password (minimal 8 karakter)");
      return;
    }
    setBusy(true); setError("");
    try {
      await api("/api/auth/register", "POST", { name, email, password });
      pesan("Berhasil ✅", "Akun dibuat. Silakan login.");
      router.replace("/login");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Daftar Akun</Text>
      <Text style={styles.sub}>Mulai menabung dari sampahmu</Text>
      <TextInput style={styles.input} placeholder="Nama" placeholderTextColor={colors.muted}
        value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor={colors.muted}
        value={email} onChangeText={setEmail} autoCapitalize="none"
        keyboardType="email-address" />
      <Password value={password} onChange={setPassword} />
      <Password value={confirm} onChange={setConfirm} label="Ulangi password" />
      <Btn title={busy ? "Memproses..." : "Daftar"} onPress={register} disabled={busy} />
      <Text style={styles.error}>{error}</Text>
      <Btn title="Kembali ke Login" variant="ghost" onPress={() => router.replace("/login")} />
    </View>
  );
}