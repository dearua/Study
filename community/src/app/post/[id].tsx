import { addComment, imageUrl, removeComment, removePost, type PostComment } from "@/api/post";
import AuthRoute from "@/components/AuthRoute";
import CustomButton from "@/components/CustomButton";
import FeedItem, { formatPostTime } from "@/components/FeedItem";
import InputField from "@/components/InputField";
import Profile from "@/components/Profile";
import PostVote from "@/components/PostVote";
import { colors } from "@/constants";
import { useProfile } from "@/hooks/useAuth";
import { feedKey, postKey, usePost } from "@/hooks/usePosts";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { ActivityIndicator, FlatList, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

function PostDetail({ id }: { id: number }) {
  const post = usePost(id);
  const profile = useProfile();
  const client = useQueryClient();
  const { showActionSheetWithOptions } = useActionSheet();
  const [content, setContent] = useState("");
  const [replyTo, setReplyTo] = useState<PostComment>();
  const commentInput = useRef<TextInput>(null);

  function refreshPost() {
    void client.invalidateQueries({ queryKey: postKey(id) });
    void client.invalidateQueries({ queryKey: feedKey });
  }

  const deletePost = useMutation({
    mutationFn: () => removePost(id),
    onSuccess: () => {
      router.dismissTo("/");
      void client.invalidateQueries({ queryKey: feedKey });
      client.removeQueries({ queryKey: postKey(id), exact: true });
    },
    onError: () => Toast.show({ type: "error", text1: "게시글을 삭제하지 못했어요." }),
  });
  const createComment = useMutation({
    mutationFn: (comment: string) => addComment(id, comment, replyTo?.id),
    onSuccess: () => {
      setContent("");
      setReplyTo(undefined);
      Keyboard.dismiss();
      refreshPost();
    },
    onError: () => Toast.show({ type: "error", text1: "댓글을 등록하지 못했어요." }),
  });
  const deleteComment = useMutation({
    mutationFn: removeComment,
    onSuccess: refreshPost,
    onError: () => Toast.show({ type: "error", text1: "댓글을 삭제하지 못했어요." }),
  });

  if (post.isPending) return <ActivityIndicator />;
  if (!post.data) return <CustomButton label="게시글 다시 불러오기" onPress={() => void post.refetch()} />;
  const item = post.data;
  const userId = profile.data?.id;
  const isOwner = userId === item.author.id;
  const comments = item.comments?.filter((comment) =>
    !comment.isDeleted || comment.replies.some((reply) => !reply.isDeleted),
  ) ?? [];

  function openOptions() {
    showActionSheetWithOptions({ options: ["수정", "삭제", "취소"], destructiveButtonIndex: 1, cancelButtonIndex: 2 }, (index) => {
      if (index === 0) router.push({ pathname: "/post/update/[id]", params: { id } });
      if (index === 1) deletePost.mutate();
    });
  }

  function renderComment(comment: PostComment, parent?: PostComment) {
    if (comment.isDeleted) return <Text style={styles.deleted}>삭제된 댓글이에요.</Text>;
    return (
      <View style={styles.commentBody}>
        <View style={styles.commentHeader}>
          <View style={styles.screen}><Profile nickname={comment.user.nickname ?? "알 수 없는 사용자"} imageUri={imageUrl(comment.user.imageUri)} caption={formatPostTime(comment.createdAt)} /></View>
          {comment.user.id === profile.data?.id && (
            <CustomButton label="댓글 삭제" variant="standard" size="medium" disabled={deleteComment.isPending} onPress={() => {
              showActionSheetWithOptions({ options: ["삭제", "취소"], cancelButtonIndex: 1, destructiveButtonIndex: 0 }, (index) => {
                if (index === 0) {
                  if (replyTo?.id === comment.id) setReplyTo(undefined);
                  deleteComment.mutate(comment.id);
                }
              });
            }} />
          )}
        </View>
        <Text>{comment.content}</Text>
        {(!parent || !parent.isDeleted) && (
          <CustomButton label="답글" size="medium" variant="standard" disabled={createComment.isPending}
            onPress={() => {
              setReplyTo(parent ?? comment);
              commentInput.current?.focus();
            }} />
        )}
      </View>
    );
  }

  function submitComment() {
    if (content.trim() && !createComment.isPending) createComment.mutate(content.trim());
  }

  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}>
        <FlatList
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={<><FeedItem post={item} option={isOwner ? (
            <CustomButton label="게시글 메뉴" size="medium" variant="standard" disabled={deletePost.isPending} onPress={openOptions} />
          ) : undefined} />
          {userId !== undefined && item.votes?.map((vote) => (
            <PostVote key={vote.id} vote={vote} postId={id} userId={userId} />
          ))}
          <Text style={styles.heading}>댓글 {item.commentCount}</Text></>}
          data={comments}
          keyExtractor={(comment) => String(comment.id)}
          ListEmptyComponent={<Text style={styles.empty}>아직 댓글이 없어요.</Text>}
          renderItem={({ item: comment }) => (
            <View style={styles.comment}>
              {renderComment(comment)}
              {comment.replies.filter((reply) => !reply.isDeleted).map((reply) => (
                <View key={reply.id} style={styles.reply}>{renderComment(reply, comment)}</View>
              ))}
            </View>
          )}
        />
        {replyTo && (
          <View style={styles.replyBanner}>
            <Text>{replyTo.user.nickname ?? "댓글"}에 답글 쓰는 중</Text>
            <CustomButton label="답글 취소" size="medium" variant="standard"
              disabled={createComment.isPending} onPress={() => setReplyTo(undefined)} />
          </View>
        )}
        <View style={styles.composer}>
          <View style={styles.screen}>
            <InputField ref={commentInput} accessibilityLabel={replyTo ? "답글" : "댓글"} placeholder="댓글을 입력해주세요." value={content}
              editable={!createComment.isPending} onChangeText={setContent} returnKeyType="send" onSubmitEditing={submitComment} />
          </View>
          <CustomButton label="등록" size="medium" disabled={!content.trim() || createComment.isPending} onPress={submitComment} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = Number(id);
  if (!Number.isSafeInteger(postId) || postId < 1) return <CustomButton label="홈으로" onPress={() => router.replace("/")} />;
  return <AuthRoute><PostDetail id={postId} /></AuthRoute>;
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  heading: { paddingHorizontal: 16, paddingTop: 16, fontWeight: "600", fontSize: 16 },
  empty: { padding: 16, color: colors.GRAY_600 },
  comment: { gap: 8, padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.GRAY_300 },
  commentBody: { gap: 6 },
  reply: { paddingLeft: 16, marginLeft: 10, borderLeftWidth: 2, borderColor: colors.GRAY_200 },
  replyBanner: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 12, backgroundColor: colors.GRAY_100 },
  deleted: { color: colors.GRAY_500 },
  commentHeader: { flexDirection: "row", alignItems: "center" },
  composer: { flexDirection: "row", gap: 8, padding: 12, borderTopWidth: StyleSheet.hairlineWidth, borderColor: colors.GRAY_300 },
});
