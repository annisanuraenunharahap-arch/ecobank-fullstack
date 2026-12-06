import { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch } from "react-redux";
import { api } from "../../src/api";
import { saveToken } from "../../src/session";
import { signedIn } from "../../src/authSlice";
import { colors } from "../../src/theme";
import { Password, Btn, styles } from "../../src/ui";

export default function Login() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function login() {
    setBusy(true); setError("");
    try {
      const result = await api("/api/auth/login", "POST", { email, password });
      await saveToken(result.token);
      dispatch(signedIn(result));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.page}>
      <View style={styles.logo}>
        <Ionicons name="leaf" size={36} color={colors.primary} />
      </View>
      <Text style={styles.title}>EcoBank</Text>
      <Text style={styles.sub}>Masuk untuk melihat tabungan sampahmu</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={colors.muted}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Password value={password} onChange={setPassword} />
      <Btn title={busy ? "Memproses..." : "Login"} onPress={login} disabled={busy} />
      <Text style={styles.error}>{error}</Text>
      <Link href="/register" style={styles.link}>Belum punya akun? Daftar</Link>
    </View>
  );
}