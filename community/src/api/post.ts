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
  comments?: PostComment[];
};

type PostInput = Pick<Post, "title" | "description" | "imageUris">;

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

export async function addComment(postId: number, content: string) {
  await api.post("/comments", { postId, content }, await authConfig());
}

export async function removeComment(id: number) {
  await api.delete(`/comments/${id}`, await authConfig());
}
