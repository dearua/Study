import { colors } from "@/constants";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "./CustomButton";
import InputField from "./InputField";

export default function AuthForm({ signup = false }: { signup?: boolean }) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        {signup && (
          <InputField
            label="닉네임"
            placeholder="닉네임을 입력해주세요."
            autoComplete="nickname"
          />
        )}
        <InputField
          label="이메일"
          placeholder="이메일을 입력해주세요."
          keyboardType="email-address"
          autoComplete="email"
        />
        <InputField
          label="비밀번호"
          placeholder="비밀번호를 입력해주세요."
          secureTextEntry={!passwordVisible}
          autoComplete={signup ? "new-password" : "current-password"}
          rightChild={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={passwordVisible ? "비밀번호 숨기기" : "비밀번호 보기"}
              hitSlop={8}
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Text style={styles.visibility}>{passwordVisible ? "숨기기" : "보기"}</Text>
            </Pressable>
          }
        />
        {signup && (
          <InputField
            label="비밀번호 확인"
            placeholder="비밀번호를 다시 입력해주세요."
            secureTextEntry
            autoComplete="new-password"
          />
        )}
        <CustomButton
          label={signup ? "회원가입하기" : "로그인하기"}
          disabled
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
