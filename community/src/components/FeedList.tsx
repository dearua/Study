import { colors } from "@/constants";
import { useFeed } from "@/hooks/usePosts";
import { router } from "expo-router";
import { ActivityIndicator, FlatList, StyleSheet, Text } from "react-native";
import CustomButton from "./CustomButton";
import FeedItem from "./FeedItem";

export default function FeedList() {
  const feed = useFeed();
  const posts = [...new Map(feed.data?.pages.flat().map((post) => [post.id, post])).values()];

  if (feed.isPending) return <ActivityIndicator style={styles.empty} />;
  if (!feed.data && feed.isError) {
    return <CustomButton label="피드 다시 불러오기" size="medium" onPress={() => void feed.refetch()} />;
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => (
        <FeedItem post={item} onPress={() => router.push({ pathname: "/post/[id]", params: { id: item.id } })} />
      )}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>아직 게시글이 없어요.</Text>}
      refreshing={feed.isRefetching}
      onRefresh={() => void feed.refetch()}
      onEndReachedThreshold={0.4}
      onEndReached={() => {
        if (feed.hasNextPage && !feed.isFetching && !feed.isFetchNextPageError) void feed.fetchNextPage();
      }}
      ListFooterComponent={feed.isFetchingNextPage ? <ActivityIndicator /> : feed.isFetchNextPageError ? (
        <CustomButton label="다음 글 다시 불러오기" size="medium" onPress={() => void feed.fetchNextPage()} />
      ) : null}
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, gap: 8, paddingBottom: 8, backgroundColor: colors.GRAY_100 },
  empty: { padding: 24, textAlign: "center", color: colors.GRAY_600 },
});
