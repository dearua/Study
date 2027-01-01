import AuthRoute from "@/components/AuthRoute";
import CustomButton from "@/components/CustomButton";
import { useAuthActions } from "@/hooks/useAuth";
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingScreen() {
  const { logout } = useAuthActions();

  return (
    <AuthRoute>
      <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
        <Text style={styles.title}>설정</Text>
        <CustomButton
          label="로그아웃"
          variant="outlined"
          disabled={logout.isPending}
          onPress={() => logout.mutate()}
        />
        <CustomButton
          label="Flexbox 실습"
          size="medium"
          variant="standard"
          onPress={() => router.push("/flexbox")}
        />
      </SafeAreaView>
    </AuthRoute>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: "bold" },
});
