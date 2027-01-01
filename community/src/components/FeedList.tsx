import { colors } from "@/constants";
import { FlatList, StyleSheet, Text } from "react-native";
import FeedItem, { type FeedPost } from "./FeedItem";

export default function FeedList({ posts }: { posts: FeedPost[] }) {
  return (
    <FlatList
      data={posts}
      keyExtractor={(post) => post.id}
      renderItem={({ item }) => <FeedItem post={item} />}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>아직 게시글이 없어요.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: { gap: 8, paddingBottom: 8, backgroundColor: colors.GRAY_100 },
  empty: { padding: 24, textAlign: "center", color: colors.GRAY_600 },
});
