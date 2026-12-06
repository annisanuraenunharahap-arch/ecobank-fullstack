import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const KEY = "ecobank_token";

export async function saveToken(token) {
  if (Platform.OS === "web") return; // web: sesi di memori saja
  await SecureStore.setItemAsync(KEY, token);
}

export async function loadToken() {
  if (Platform.OS === "web") return null;
  return SecureStore.getItemAsync(KEY);
}

export async function clearToken() {
  if (Platform.OS === "web") return;
  await SecureStore.deleteItemAsync(KEY);
}