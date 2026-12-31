import { router } from "expo-router";
import { Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white", padding: 16 }}>
      <Text>홈 스크린</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push("/flexbox")}
        style={{ alignSelf: "flex-start", paddingVertical: 12 }}
      >
        <Text>Flexbox 실습</Text>
      </Pressable>
    </SafeAreaView>
  );
}
