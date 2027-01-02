import { toggleLike, type Post } from "@/api/post";
import { type InfiniteData, useIsMutating, useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { feedKey, postKey } from "./usePosts";

const likeKey = ["posts", "like"] as const;

export function useLikePost(id: number) {
  const client = useQueryClient();
  const mutationKey = [...likeKey, id];
  const pending = useIsMutating({ mutationKey }) > 0;
  const detailKey = postKey(id);

  function updateLikes(likes: Post["likes"]) {
    client.setQueryData<Post>(detailKey, (post) => post && { ...post, likes });
    client.setQueryData<InfiniteData<Post[]>>(feedKey, (feed) => feed && ({
      ...feed,
      pages: feed.pages.map((page) => page.map((post) => post.id === id ? { ...post, likes } : post)),
    }));
  }

  const mutation = useMutation({
    mutationKey,
    mutationFn: (_userId: number) => toggleLike(id),
    onMutate: async (userId) => {
      await Promise.all([
        client.cancelQueries({ queryKey: detailKey }),
        client.cancelQueries({ queryKey: feedKey }),
      ]);
      const previous = client.getQueryData<Post>(detailKey)?.likes ??
        client.getQueryData<InfiniteData<Post[]>>(feedKey)?.pages.flat().find((post) => post.id === id)?.likes;
      if (previous) {
        const next = previous.some((like) => like.userId === userId)
          ? previous.filter((like) => like.userId !== userId)
          : [...previous, { userId }];
        updateLikes(next);
      }
      return previous;
    },
    onError: (_error, _userId, previous) => {
      if (previous) updateLikes(previous);
      Toast.show({ type: "error", text1: "좋아요를 변경하지 못했어요." });
    },
    onSettled: () => {
      void client.invalidateQueries({ queryKey: detailKey });
      if (client.isMutating({ mutationKey: likeKey }) === 1) {
        void client.invalidateQueries({ queryKey: feedKey });
      }
    },
  });

  return { toggle: mutation.mutate, pending };
}
