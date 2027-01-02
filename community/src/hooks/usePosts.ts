import { getPost, listPosts } from "@/api/post";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const feedKey = ["posts", "feed"] as const;
export const postKey = (id: number) => ["posts", "detail", id] as const;

export function useFeed() {
  return useInfiniteQuery({
    queryKey: feedKey,
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) => listPosts(pageParam, signal),
    getNextPageParam: (lastPage, _, page) => lastPage.length === 10 ? page + 1 : undefined,
  });
}

export function usePost(id: number) {
  return useQuery({
    queryKey: postKey(id),
    queryFn: ({ signal }) => getPost(id, signal),
    staleTime: 30_000,
    retry: false,
  });
}
