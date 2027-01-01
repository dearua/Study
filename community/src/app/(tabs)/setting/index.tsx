import CustomButton from "@/components/CustomButton";
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingScreen() {
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <Text style={styles.title}>설정</Text>
      <CustomButton label="로그인" variant="outlined" onPress={() => router.push("/auth")} />
      <CustomButton label="Flexbox 실습" size="medium" variant="standard" onPress={() => router.push("/flexbox")} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: "bold" },
});
