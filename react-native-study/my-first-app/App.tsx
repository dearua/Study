import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function App() {
  const [isLogin, setIsLogin] = useState<boolean>(false);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {isLogin ? `환영합니다` : `로그인이 필요합니다`}
      </Text>
      <Pressable
        style={styles.button}
        onPress={() => setIsLogin((prev) => !prev)}
      >
        <Text style={styles.buttonText}>{isLogin ? `로그아웃` : `로그인`}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontWeight: "bold",
    fontSize: 24,
  },
  button: {
    backgroundColor: "royalblue",
    padding: 20,
    borderRadius: 10,
    margin: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 24,
  },
});
