import { imageUrl, savePost, uploadImages, type Post, type PostImage } from "@/api/post";
import { feedKey, postKey } from "@/hooks/usePosts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import CustomButton from "./CustomButton";
import InputField from "./InputField";
import PostImages from "./PostImages";
import VoteEditor, { type VoteDraft } from "./VoteEditor";

type Attachment = { stored: PostImage } | { picked: ImagePicker.ImagePickerAsset };
const maxImages = 5;
const maxBytes = 20 * 1024 * 1024;

function attachmentUrl(attachment: Attachment) {
  return "picked" in attachment ? attachment.picked.uri : imageUrl(attachment.stored.uri) ?? attachment.stored.uri;
}

export default function PostEditor({ post }: { post?: Post }) {
  const client = useQueryClient();
  const form = useForm({ defaultValues: { title: post?.title ?? "", description: post?.description ?? "" } });
  const [attachments, setAttachments] = useState<Attachment[]>(() =>
    (post?.imageUris ?? []).map((stored) => ({ stored })),
  );
  const [vote, setVote] = useState<VoteDraft>();
  const [editingVote, setEditingVote] = useState(false);
  const [picking, setPicking] = useState(false);

  async function pickImages() {
    setPicking(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: maxImages - attachments.length,
        quality: 0.8,
      });
      if (result.canceled) return;
      const accepted = result.assets.filter((asset) => !asset.fileSize || asset.fileSize <= maxBytes);
      if (accepted.length !== result.assets.length) {
        Toast.show({ type: "error", text1: "20MB 이하의 이미지만 첨부할 수 있어요." });
      }
      setAttachments((current) => [...current, ...accepted.map((picked) => ({ picked }))].slice(0, maxImages));
    } catch {
      Toast.show({ type: "error", text1: "사진을 선택하지 못했어요." });
    } finally {
      setPicking(false);
    }
  }

  const save = useMutation({
    mutationFn: async (values: { title: string; description: string }) => {
      const picks = attachments.flatMap((attachment) => "picked" in attachment ? [attachment.picked] : []);
      const body = new FormData();
      for (const asset of picks) {
        const extension = asset.mimeType === "image/png" ? "png" : "jpg";
        const name = asset.fileName ?? `photo-${Date.now()}.${extension}`;
        if (asset.file) body.append("images", asset.file, name);
        else {
          // React Native FormData accepts a file URI with filename and MIME type.
          const file = { uri: asset.uri, name, type: asset.mimeType ?? `image/${extension === "jpg" ? "jpeg" : extension}` };
          body.append("images", file as unknown as Blob);
        }
      }
      const uploaded = picks.length ? await uploadImages(body) : [];
      if (uploaded.length !== picks.length) throw new Error("이미지 업로드 응답이 올바르지 않아요.");
      let index = 0;
      const imageUris = attachments.map((attachment) =>
        "stored" in attachment ? attachment.stored : uploaded[index++],
      );
      setAttachments(imageUris.map((stored) => ({ stored })));
      return savePost({
        title: values.title.trim(),
        description: values.description.trim(),
        imageUris,
        ...(!post && vote ? {
          voteTitle: vote.title.trim(),
          voteOptions: vote.options.map(({ content }, displayPriority) => ({ content: content.trim(), displayPriority })),
        } : {}),
      }, post?.id);
    },
    onSuccess: (id) => {
      void client.invalidateQueries({ queryKey: feedKey });
      void client.invalidateQueries({ queryKey: postKey(id) });
      if (post && router.canGoBack()) router.back();
      else router.replace({ pathname: "/post/[id]", params: { id } });
      Toast.show({ type: "success", text1: "게시글을 저장했어요." });
    },
    onError: () => Toast.show({ type: "error", text1: "게시글을 저장하지 못했어요.", text2: "연결 상태와 첨부 파일을 확인해주세요." }),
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
        {attachments.length > 0 && (
          <View>
            <PostImages urls={attachments.map(attachmentUrl)} />
            <View style={styles.buttons}>
              {attachments.map((attachment, index) => (
                <CustomButton key={`${index}-${attachmentUrl(attachment)}`} label={`사진 ${index + 1} 빼기`} size="medium" variant="standard"
                  disabled={save.isPending || picking} onPress={() => setAttachments((current) => current.filter((_, item) => item !== index))} />
              ))}
            </View>
          </View>
        )}
        <CustomButton label={`사진 첨부 (${attachments.length}/${maxImages})`} variant="outlined"
          disabled={attachments.length >= maxImages || save.isPending || picking} onPress={() => void pickImages()} />
        {!post && (
          <>
            {vote && <Text>{vote.title} · 선택지 {vote.options.length}개</Text>}
            <View style={styles.buttons}>
              <CustomButton label={vote ? "투표 수정" : "투표 첨부"} size="medium" variant="outlined"
                disabled={save.isPending} onPress={() => setEditingVote(true)} />
              {vote && <CustomButton label="투표 빼기" size="medium" variant="standard"
                disabled={save.isPending} onPress={() => setVote(undefined)} />}
            </View>
          </>
        )}
        <CustomButton label="저장" disabled={save.isPending || picking} onPress={form.handleSubmit((values) => {
          if (!save.isPending) save.mutate(values);
        })} />
      </ScrollView>
      {editingVote && <VoteEditor draft={vote} close={() => setEditingVote(false)} save={(draft) => {
        setVote(draft);
        setEditingVote(false);
      }} />}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  form: { padding: 16, gap: 16 },
  buttons: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
});
