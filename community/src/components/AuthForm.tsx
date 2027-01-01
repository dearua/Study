import { colors } from "@/constants";
import { useAuthActions } from "@/hooks/useAuth";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Keyboard, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "./CustomButton";
import InputField from "./InputField";

type FormValues = { email: string; password: string; passwordConfirm: string };

export default function AuthForm({ signup = false }: { signup?: boolean }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const submitting = useRef(false);
  const actions = useAuthActions();
  const action = signup ? actions.signup : actions.login;
  const { control, getValues, handleSubmit, setFocus } = useForm<FormValues>({
    defaultValues: { email: "", password: "", passwordConfirm: "" },
  });

  const submit = handleSubmit(async ({ email, password }) => {
    if (submitting.current) return;
    submitting.current = true;
    Keyboard.dismiss();
    try {
      await action.mutateAsync({ email: email.trim(), password });
    } catch {
      // The mutation displays the request error in a toast.
    } finally {
      submitting.current = false;
    }
  });

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Controller
          control={control}
          name="email"
          rules={{
            validate: (value) =>
              (value.trim().length >= 6 && value.trim().length <= 50 &&
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) ||
              "이메일을 6~50자의 올바른 형식으로 입력해주세요.",
          }}
          render={({ field, fieldState }) => (
            <InputField
              ref={field.ref}
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              label="이메일"
              placeholder="이메일을 입력해주세요."
              keyboardType="email-address"
              autoComplete="email"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => setFocus("password")}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          rules={{
            minLength: { value: 8, message: "비밀번호는 8자 이상이어야 해요." },
            maxLength: { value: 20, message: "비밀번호는 20자 이하여야 해요." },
            required: "비밀번호를 입력해주세요.",
          }}
          render={({ field, fieldState }) => (
            <InputField
              ref={field.ref}
              value={field.value}
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              error={fieldState.error?.message}
              label="비밀번호"
              placeholder="비밀번호를 입력해주세요."
              secureTextEntry={!passwordVisible}
              autoComplete={signup ? "new-password" : "current-password"}
              returnKeyType={signup ? "next" : "done"}
              submitBehavior={signup ? "submit" : "blurAndSubmit"}
              onSubmitEditing={signup ? () => setFocus("passwordConfirm") : () => void submit()}
              rightChild={
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={passwordVisible ? "비밀번호 숨기기" : "비밀번호 보기"}
                  hitSlop={8}
                  onPress={() => setPasswordVisible((visible) => !visible)}
                >
                  <Text style={styles.visibility}>{passwordVisible ? "숨기기" : "보기"}</Text>
                </Pressable>
              }
            />
          )}
        />
        {signup && (
          <Controller
            control={control}
            name="passwordConfirm"
            rules={{
              required: "비밀번호를 한 번 더 입력해주세요.",
              validate: (value) =>
                value === getValues("password") || "비밀번호가 일치하지 않아요.",
            }}
            render={({ field, fieldState }) => (
              <InputField
                ref={field.ref}
                value={field.value}
                onBlur={field.onBlur}
                onChangeText={field.onChange}
                error={fieldState.error?.message}
                label="비밀번호 확인"
                placeholder="비밀번호를 다시 입력해주세요."
                secureTextEntry
                autoComplete="new-password"
                returnKeyType="done"
                onSubmitEditing={() => void submit()}
              />
            )}
          />
        )}
        <CustomButton
          label={action.isPending ? "처리 중..." : signup ? "회원가입하기" : "로그인하기"}
          disabled={action.isPending}
          onPress={() => void submit()}
          style={styles.submit}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.WHITE },
  form: { padding: 24, gap: 16 },
  visibility: { color: colors.GRAY_700, fontSize: 13, marginLeft: 8 },
  submit: { marginTop: 8 },
});
