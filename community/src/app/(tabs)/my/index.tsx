import CustomButton from "@/components/CustomButton";
import Profile from "@/components/Profile";
import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MyScreen() {
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <Profile nickname="게스트" caption="로그인하면 내 프로필을 확인할 수 있어요." />
      <CustomButton label="로그인" onPress={() => router.push("/auth")} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 20 },
});
