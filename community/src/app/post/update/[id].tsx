import AuthRoute from "@/components/AuthRoute";
import CustomButton from "@/components/CustomButton";
import PostEditor from "@/components/PostEditor";
import { useProfile } from "@/hooks/useAuth";
import { usePost } from "@/hooks/usePosts";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Text } from "react-native";

function EditPost({ id }: { id: number }) {
  const post = usePost(id);
  const profile = useProfile();
  if (post.isPending) return <ActivityIndicator />;
  if (!post.data) return <CustomButton label="다시 시도" onPress={() => void post.refetch()} />;
  if (post.data.author.id !== profile.data?.id) return <Text>작성자만 수정할 수 있어요.</Text>;
  return <PostEditor key={id} post={post.data} />;
}

export default function EditPostScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = Number(id);
  if (!Number.isSafeInteger(postId) || postId < 1) return <CustomButton label="홈으로" onPress={() => router.replace("/")} />;
  return <AuthRoute><EditPost id={postId} /></AuthRoute>;
}
