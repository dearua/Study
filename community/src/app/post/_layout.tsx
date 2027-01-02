import { Stack } from "expo-router";

export default function PostLayout() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: "white" } }}>
      <Stack.Screen name="write" options={{ title: "글쓰기" }} />
      <Stack.Screen name="[id]" options={{ title: "게시글" }} />
      <Stack.Screen name="update/[id]" options={{ title: "게시글 수정" }} />
    </Stack>
  );
}
