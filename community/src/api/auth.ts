import axios from "axios";
import { Platform } from "react-native";

export type Credentials = { email: string; password: string };
export type AuthProfile = { id: number; nickname: string; imageUri?: string | null };

const localHost = Platform.OS === "android" ? "10.0.2.2" : "localhost";
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || `http://${localHost}:3030`,
  timeout: 10000,
});

export async function signUp(credentials: Credentials) {
  await api.post("/auth/signup", credentials);
}

export async function signIn(credentials: Credentials) {
  const { data } = await api.post<{ accessToken: string }>("/auth/signin", credentials);
  return data.accessToken;
}

export async function getMe(token: string, signal?: AbortSignal) {
  const { data } = await api.get<AuthProfile>("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  });
  return data;
}

export function showAuthError(error: unknown) {
  const fallback = "인증 요청을 완료하지 못했어요.";
  if (!axios.isAxiosError<{ message?: string | string[] }>(error)) return fallback;
  if (!error.response) return "백엔드 서버에 연결할 수 없어요. 서버 주소와 실행 상태를 확인해주세요.";
  const message = error.response.data?.message;
  return (Array.isArray(message) ? message.join("\n") : message) || fallback;
}
