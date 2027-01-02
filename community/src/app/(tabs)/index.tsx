import { useProfile } from "@/hooks/useAuth";
import CustomButton from "@/components/CustomButton";
import FeedList from "@/components/FeedList";
import { colors } from "@/constants";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { data: profile } = useProfile();
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>피드</Text>
        <CustomButton
          label={profile ? "글쓰기" : "로그인"}
          size="medium"
          variant="standard"
          onPress={() => router.push(profile ? "/post/write" : "/auth")}
        />
      </View>
      <FeedList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.WHITE },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderBottomColor: colors.GRAY_300,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: { fontSize: 22, fontWeight: "bold", color: colors.BLACK },
});
