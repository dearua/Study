import { useState } from "react";
import { View, Text, Pressable, StyleSheet, TextInput } from "react-native";

export default function App() {
  const [isLogin, setIsLogin] = useState<boolean>(false);
  const [name, setName] = useState<string>("");

  function showname(name: string) {
    if (name.trim() === "") {
      alert("이름을 입력해주세요");
      return;
    }
    setName(name);
  }

  function handleLogin() {
    if (name.trim() === "") {
      alert("이름을 입력해주세요");
      return;
    }
    setIsLogin(true);
  }

  return (
    <View style={styles.container}>
      {isLogin ? (
        <MyPage onLogout={() => setIsLogin(false)} name={name} />
      ) : (
        <Login onLogin={handleLogin} showName={showname} />
      )}
    </View>
  );
}

interface LoginProps {
  onLogin: () => void;
  showName: (name: string) => void;
}

function Login({ onLogin, showName }: LoginProps) {
  const [inputName, setInputName] = useState<string>("");

  return (
    <View style={styles.container}>
      <Text style={styles.text}>로그인이 필요합니다</Text>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TextInput
          style={styles.input}
          placeholder="이름을 입력하세요"
          placeholderTextColor={"gray"}
          value={inputName}
          onChangeText={setInputName}
        ></TextInput>
        <Pressable
          style={styles.button}
          onPress={() => {
            (showName(inputName), setInputName(""));
          }}
        >
          <Text style={styles.buttonText}>저장</Text>
        </Pressable>
      </View>
      <Pressable
        style={styles.button}
        onPress={() => {
          onLogin();
        }}
      >
        <Text style={styles.buttonText}>로그인</Text>
      </Pressable>
    </View>
  );
}

interface MyPageProps {
  onLogout: () => void;
  name: string;
}

function MyPage({ onLogout, name }: MyPageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`${name}님 환영합니다`}</Text>
      <Pressable style={styles.button} onPress={onLogout}>
        <Text style={styles.buttonText}>로그아웃</Text>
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
  input: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 10,
    height: 30,
    padding: 10,
  },
});
