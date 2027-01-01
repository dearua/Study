import { useProfile } from "@/hooks/useAuth";
import { router, useFocusEffect } from "expo-router";
import { type ReactNode, useCallback } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import CustomButton from "./CustomButton";

export default function AuthRoute({ children }: { children: ReactNode }) {
  const profile = useProfile();
  const guest = profile.data === null;

  useFocusEffect(useCallback(() => {
    if (guest) router.replace("/auth");
  }, [guest]));

  if (profile.isPending) {
    return <View style={styles.center}><ActivityIndicator accessibilityLabel="로그인 상태 확인 중" /></View>;
  }

  if (profile.isError && !profile.data) {
    return (
      <View style={styles.center}>
        <Text>로그인 상태를 확인하지 못했어요.</Text>
        <CustomButton label="다시 시도" size="medium" onPress={() => void profile.refetch()} />
      </View>
    );
  }

  return profile.data ? children : null;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
});
