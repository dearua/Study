import { imageUrl, type Post } from "@/api/post";
import { colors } from "@/constants";
import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import dayjs from "dayjs";
import "dayjs/locale/ko";
import relativeTime from "dayjs/plugin/relativeTime";
import { type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Profile from "./Profile";
import PostImages from "./PostImages";
import { useProfile } from "@/hooks/useAuth";
import { useLikePost } from "@/hooks/useLikePost";
import { router } from "expo-router";

dayjs.extend(relativeTime);

export function formatPostTime(date: string) {
  return dayjs(date).locale("ko").fromNow();
}

export default function FeedItem({ post, onPress, option }: {
  post: Post;
  onPress?: () => void;
  option?: ReactNode;
}) {
  const { data: profile } = useProfile();
  const { toggle, pending } = useLikePost(post.id);
  const liked = post.likes.some((like) => like.userId === profile?.id);
  const urls = post.imageUris.flatMap((image) => imageUrl(image.uri) ?? []);

  const stats = [
    { icon: "thumb-up", label: "좋아요", count: post.likes.length },
    { icon: "comment", label: "댓글", count: post.commentCount },
    { icon: "remove-red-eye", label: "조회", count: post.viewCount },
  ] as const;

  const body = (
    <>
      <Text style={styles.title}>{post.title}</Text>
      <Text numberOfLines={onPress ? 3 : undefined} style={styles.description}>{post.description}</Text>
      {onPress && post.hasVote && <Text style={styles.vote}>투표 · {post.voteCount}명 참여</Text>}
    </>
  );

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.profile}>
            <Profile nickname={post.author.nickname ?? "알 수 없는 사용자"} imageUri={imageUrl(post.author.imageUri)} caption={formatPostTime(post.createdAt)} />
          </View>
          {option}
        </View>
        {onPress ? <Pressable accessibilityRole="button" onPress={onPress}>{body}</Pressable> : body}
        {urls.length > 0 && <PostImages urls={urls} />}
      </View>
      <View style={styles.stats}>
        {stats.map(({ icon, label, count }) => {
          const content = (
            <>
              <MaterialIcons name={icon} size={16} color={icon === "thumb-up" && liked ? colors.ORANGE_600 : colors.GRAY_700} />
              <Text style={styles.statText}>{count || label}</Text>
            </>
          );
          return icon === "thumb-up" ? (
            <Pressable key={icon} style={styles.stat} accessibilityRole="button" accessibilityLabel={`좋아요 ${count}`}
              accessibilityState={{ selected: liked, disabled: pending }} disabled={pending}
              onPress={() => profile ? toggle(profile.id) : router.push("/auth")}>
              {content}
            </Pressable>
          ) : <View key={icon} style={styles.stat} accessible accessibilityLabel={`${label} ${count}`}>{content}</View>;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.WHITE },
  content: { padding: 16, gap: 8 },
  header: { flexDirection: "row", alignItems: "center" },
  profile: { flex: 1 },
  title: { color: colors.BLACK, fontWeight: "600", fontSize: 18, marginBottom: 6 },
  description: { color: colors.GRAY_700, fontSize: 16, lineHeight: 23 },
  vote: { color: colors.ORANGE_600, marginTop: 8 },
  stats: { flexDirection: "row", borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors.GRAY_300 },
  stat: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, paddingVertical: 14 },
  statText: { color: colors.GRAY_700, fontSize: 14 },
});
