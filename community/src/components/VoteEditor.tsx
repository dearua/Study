import { colors } from "@/constants";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "./CustomButton";
import InputField from "./InputField";

export type VoteDraft = { title: string; options: { content: string }[] };

export default function VoteEditor({ draft, close, save }: {
  draft?: VoteDraft;
  close: () => void;
  save: (draft: VoteDraft) => void;
}) {
  const form = useForm<VoteDraft>({
    defaultValues: draft ?? { title: "", options: [{ content: "" }, { content: "" }] },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "options" });

  return (
    <Modal visible onRequestClose={close} animationType="slide">
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>투표 첨부</Text>
          <Controller control={form.control} name="title"
            rules={{ validate: (value) => !!value.trim() || "투표 제목을 입력해주세요." }}
            render={({ field, fieldState }) => (
              <InputField ref={field.ref} label="투표 제목" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />
            )}
          />
          {fields.map((option, index) => (
            <View key={option.id} style={styles.row}>
              <View style={styles.screen}>
                <Controller control={form.control} name={`options.${index}.content`}
                  rules={{ validate: (value) => !!value.trim() || "선택지를 입력해주세요." }}
                  render={({ field, fieldState }) => (
                    <InputField ref={field.ref} label={`선택지 ${index + 1}`} value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />
                  )}
                />
              </View>
              {fields.length > 2 && <CustomButton label={`선택지 ${index + 1} 삭제`} size="medium" variant="standard" onPress={() => remove(index)} />}
            </View>
          ))}
          <CustomButton label="선택지 추가" variant="outlined" onPress={() => append({ content: "" })} />
          <CustomButton label="투표 첨부하기" onPress={form.handleSubmit(save)} />
          <CustomButton label="취소" variant="standard" onPress={close} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.WHITE },
  form: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: "bold" },
  row: { flexDirection: "row", gap: 8, alignItems: "center" },
});
