import { api } from "@/api/auth";
import { readToken } from "@/utils/session";

type Author = { id: number | null; nickname: string | null; imageUri?: string | null };
export type PostImage = { id?: number; uri: string };
export type PostComment = {
  id: number;
  content: string;
  createdAt: string;
  isDeleted: boolean;
  user: Author;
};

export type Post = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  author: Author;
  imageUris: PostImage[];
  likes: { userId: number }[];
  commentCount: number;
  viewCount: number;
  comments?: (PostComment & { replies: PostComment[] })[];
  votes?: PostVote[];
  hasVote: boolean;
  voteCount: number;
};

export type PostVote = {
  id: number;
  title: string;
  options: {
    id: number;
    content: string;
    userVotes: { userId: number }[];
  }[];
};

type PostInput = Pick<Post, "title" | "description" | "imageUris"> & {
  voteTitle?: string;
  voteOptions?: { content: string; displayPriority: number }[];
};

async function authConfig() {
  const token = await readToken();
  if (!token) throw new Error("로그인이 필요해요.");
  return { headers: { Authorization: `Bearer ${token}` } };
}

export function imageUrl(uri?: string | null) {
  return uri ? new URL(uri, api.defaults.baseURL).href : undefined;
}

export async function listPosts(page: number, signal: AbortSignal) {
  const { data } = await api.get<Post[]>("/posts", { params: { page }, signal });
  return data;
}

export async function getPost(id: number, signal: AbortSignal) {
  const { data } = await api.get<Post>(`/posts/${id}`, { signal });
  return data;
}

export async function savePost(input: PostInput, id?: number) {
  const config = await authConfig();
  const request = id === undefined
    ? api.post<number>("/posts", input, config)
    : api.patch<number>(`/posts/${id}`, input, config);
  return (await request).data;
}

export async function removePost(id: number) {
  await api.delete(`/posts/${id}`, await authConfig());
}

export async function addComment(postId: number, content: string, parentCommentId?: number) {
  await api.post("/comments", { postId, content, parentCommentId }, await authConfig());
}

export async function removeComment(id: number) {
  await api.delete(`/comments/${id}`, await authConfig());
}

export async function uploadImages(body: FormData) {
  const config = await authConfig();
  const response = await fetch(new URL("/images", api.defaults.baseURL), {
    method: "POST",
    headers: config.headers,
    body,
  });
  if (!response.ok) throw new Error("이미지를 올리지 못했어요.");
  return (await response.json() as string[]).map((uri) => ({ uri }));
}

export async function voteOnPost(postId: number, optionId: number) {
  await api.post(`/posts/${postId}/vote/${optionId}`, undefined, await authConfig());
}

export async function toggleLike(postId: number) {
  await api.post(`/likes/${postId}`, undefined, await authConfig());
}
