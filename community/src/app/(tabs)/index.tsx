import { useProfile } from "@/hooks/useAuth";
import CustomButton from "@/components/CustomButton";
import { type FeedPost } from "@/components/FeedItem";
import FeedList from "@/components/FeedList";
import { colors } from "@/constants";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const posts: FeedPost[] = [
  { id: "1", nickname: "모카", postedAt: "방금 전", title: "첫 아바타를 만들었어요", description: "어떤 색 조합이 제일 잘 어울릴까요? 오늘은 주황색 코디를 골랐어요.", likeCount: 4, commentCount: 2, viewCount: 24 },
  { id: "2", nickname: "소라", postedAt: "1시간 전", title: "주말 코디 추천", description: "편하게 입을 수 있는 아이템으로 주말 코디를 꾸며 봤어요.", likeCount: 2, commentCount: 0, viewCount: 15 },
  { id: "3", nickname: "초코", postedAt: "어제", title: "커뮤니티에 처음 왔어요", description: "다른 분들 아바타를 구경하는 재미가 있네요. 잘 부탁드려요!", likeCount: 0, commentCount: 1, viewCount: 8 },
];

export default function HomeScreen() {
  const { data: profile } = useProfile();
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>피드</Text>
        {!profile && (
          <CustomButton label="로그인" size="medium" variant="standard" onPress={() => router.push("/auth")} />
        )}
      </View>
      <FeedList posts={posts} />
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
