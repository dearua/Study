import { colors } from "@/constants";
import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import { StyleSheet, Text, View } from "react-native";
import Profile from "./Profile";

export interface FeedPost {
  id: string;
  nickname: string;
  postedAt: string;
  title: string;
  description: string;
  likeCount: number;
  commentCount: number;
  viewCount: number;
}

export default function FeedItem({ post }: { post: FeedPost }) {
  const stats = [
    { icon: "thumb-up", label: "좋아요", count: post.likeCount },
    { icon: "comment", label: "댓글", count: post.commentCount },
    { icon: "remove-red-eye", label: "조회", count: post.viewCount },
  ] as const;

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Profile nickname={post.nickname} caption={post.postedAt} />
        <Text style={styles.title}>{post.title}</Text>
        <Text numberOfLines={3} style={styles.description}>{post.description}</Text>
      </View>
      <View style={styles.stats}>
        {stats.map(({ icon, label, count }) => (
          <View key={icon} style={styles.stat} accessible accessibilityLabel={`${label} ${count}`}>
            <MaterialIcons name={icon} size={16} color={colors.GRAY_700} />
            <Text style={styles.statText}>{count || label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.WHITE },
  content: { padding: 16, gap: 8 },
  title: { color: colors.BLACK, fontWeight: "600", fontSize: 18 },
  description: { color: colors.GRAY_700, fontSize: 16, lineHeight: 23 },
  stats: { flexDirection: "row", borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors.GRAY_300 },
  stat: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, paddingVertical: 14 },
  statText: { color: colors.GRAY_700, fontSize: 14 },
});
