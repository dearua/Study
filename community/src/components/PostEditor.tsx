import { savePost, type Post } from "@/api/post";
import { feedKey, postKey } from "@/hooks/usePosts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from "react-native";
import Toast from "react-native-toast-message";
import CustomButton from "./CustomButton";
import InputField from "./InputField";

export default function PostEditor({ post }: { post?: Post }) {
  const client = useQueryClient();
  const form = useForm({ defaultValues: { title: post?.title ?? "", description: post?.description ?? "" } });
  const save = useMutation({
    mutationFn: (values: { title: string; description: string }) =>
      savePost({ title: values.title.trim(), description: values.description.trim(), imageUris: post?.imageUris ?? [] }, post?.id),
    onSuccess: (id) => {
      void client.invalidateQueries({ queryKey: feedKey });
      void client.invalidateQueries({ queryKey: postKey(id) });
      if (post && router.canGoBack()) router.back();
      else router.replace({ pathname: "/post/[id]", params: { id } });
      Toast.show({ type: "success", text1: "게시글을 저장했어요." });
    },
    onError: () => Toast.show({ type: "error", text1: "게시글을 저장하지 못했어요." }),
  });

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Controller control={form.control} name="title" rules={{ validate: (value) => !!value.trim() || "제목을 입력해주세요." }}
          render={({ field, fieldState }) => (
            <InputField ref={field.ref} label="제목" placeholder="제목을 입력해주세요." value={field.value}
              onBlur={field.onBlur} onChangeText={field.onChange} error={fieldState.error?.message}
              returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => form.setFocus("description")} />
          )}
        />
        <Controller control={form.control} name="description" rules={{ validate: (value) => !!value.trim() || "내용을 입력해주세요." }}
          render={({ field, fieldState }) => (
            <InputField ref={field.ref} label="내용" placeholder="내용을 입력해주세요." value={field.value}
              onBlur={field.onBlur} onChangeText={field.onChange} error={fieldState.error?.message}
              multiline textAlignVertical="top" />
          )}
        />
        <CustomButton label="저장" disabled={save.isPending} onPress={form.handleSubmit((values) => {
          if (!save.isPending) save.mutate(values);
        })} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  form: { padding: 16, gap: 16 },
});
