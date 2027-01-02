import { voteOnPost, type PostVote as VoteData } from "@/api/post";
import { colors } from "@/constants";
import { feedKey, postKey } from "@/hooks/usePosts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import CustomButton from "./CustomButton";

export default function PostVote({ vote, postId, userId }: { vote: VoteData; postId: number; userId: number }) {
  const [selected, setSelected] = useState<number>();
  const client = useQueryClient();
  const voted = vote.options.find((option) => option.userVotes.some((user) => user.userId === userId));
  const count = vote.options.reduce((total, option) => total + option.userVotes.length, 0);
  const submit = useMutation({
    mutationFn: (option: number) => voteOnPost(postId, option),
    onSuccess: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: postKey(postId) }),
        client.invalidateQueries({ queryKey: feedKey }),
      ]);
    },
    onError: () => Toast.show({ type: "error", text1: "투표를 등록하지 못했어요." }),
  });

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{vote.title || "투표"}</Text>
      <Text>{count}명 참여</Text>
      {vote.options.map((option) => {
        const active = option.id === (voted?.id ?? selected);
        return (
          <Pressable key={option.id} accessibilityRole="radio" accessibilityState={{ checked: active, disabled: !!voted || submit.isPending }}
            disabled={!!voted || submit.isPending} onPress={() => setSelected(option.id)}
            style={[styles.option, active && styles.selected]}>
            <Text>{option.content}</Text>
            {voted && <Text>{option.userVotes.length}표 · {Math.round(option.userVotes.length / count * 100)}%</Text>}
          </Pressable>
        );
      })}
      {!voted && <CustomButton label="투표하기" disabled={!selected || submit.isPending} onPress={() => selected && submit.mutate(selected)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginVertical: 8, gap: 8, borderWidth: 1, borderColor: colors.GRAY_300, borderRadius: 8, padding: 12 },
  title: { fontSize: 16, fontWeight: "bold" },
  option: { borderWidth: 1, borderColor: colors.GRAY_300, borderRadius: 8, padding: 10, flexDirection: "row", justifyContent: "space-between", gap: 8 },
  selected: { borderColor: colors.ORANGE_600, backgroundColor: colors.ORANGE_100 },
});
