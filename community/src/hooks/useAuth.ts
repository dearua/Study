import { getMe, showAuthError, signIn, signUp } from "@/api/auth";
import { clearToken, readToken, saveToken } from "@/utils/session";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { router } from "expo-router";
import Toast from "react-native-toast-message";

const profileKey = ["auth", "me"] as const;

function notifyError(error: unknown) {
  Toast.show({ type: "error", text1: "인증 오류", text2: showAuthError(error) });
}

export function useProfile() {
  return useQuery({
    queryKey: profileKey,
    queryFn: async ({ signal }) => {
      const token = await readToken();
      if (!token) return null;
      try {
        return await getMe(token, signal);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          if (!signal.aborted) await clearToken();
          return null;
        }
        throw error;
      }
    },
    retry: false,
    staleTime: 20_000,
  });
}

export function useAuthActions() {
  const queryClient = useQueryClient();

  const login = useMutation({
    mutationFn: async (credentials: Parameters<typeof signIn>[0]) => {
      const token = await signIn(credentials);
      const profile = await getMe(token);
      await queryClient.cancelQueries({ queryKey: profileKey });
      await saveToken(token);
      queryClient.setQueryData(profileKey, profile);
    },
    onSuccess: () => {
      router.dismissTo("/");
      Toast.show({ type: "success", text1: "로그인했어요." });
    },
    onError: notifyError,
  });

  const signup = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      router.replace("/auth/login");
      Toast.show({ type: "success", text1: "가입했어요. 이메일로 로그인해주세요." });
    },
    onError: notifyError,
  });

  const logout = useMutation({
    mutationFn: async () => {
      await queryClient.cancelQueries({ queryKey: profileKey });
      await clearToken();
      router.dismissTo("/");
      queryClient.setQueryData(profileKey, null);
    },
    onSuccess: () => Toast.show({ type: "success", text1: "로그아웃했어요." }),
    onError: notifyError,
  });

  return { login, signup, logout };
}
