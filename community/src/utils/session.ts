import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const tokenKey = "accessToken";
let webToken: string | null = null;

export async function readToken() {
  if (Platform.OS === "web") return webToken;
  return SecureStore.getItemAsync(tokenKey);
}

export async function saveToken(token: string) {
  if (Platform.OS === "web") {
    webToken = token;
    return;
  }
  await SecureStore.setItemAsync(tokenKey, token);
}

export async function clearToken() {
  if (Platform.OS === "web") {
    webToken = null;
    return;
  }
  await SecureStore.deleteItemAsync(tokenKey);
}
