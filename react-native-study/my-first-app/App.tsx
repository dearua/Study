import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  FlatList,
  Button,
} from "react-native";
import { TextInput } from "react-native";
import { useState } from "react";

export default function App() {
  const [name, setName] = useState<string>("");
  const [count, setCount] = useState<number>(0);

  interface User {
    id: number;
    name: string;
  }

  const users: User[] = [
    { id: 1, name: "김민주" },
    { id: 2, name: "정서진" },
    { id: 3, name: "홍길동" },
  ];

  const newUser = {
    id: Date.now(),
    name: name,
  };
  const [user, setUser] = useState<User[]>(users);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>안녕하세요</Text>
      <Text style={styles.subTitle}>리액트 네이티브 공부 중</Text>
      <Pressable style={styles.button} onPress={() => setCount(count + 1)}>
        <Text style={styles.buttonText}>클릭하기</Text>
      </Pressable>
      <Text style={styles.title}>{count}</Text>
      <View style={styles.inputDiv}>
        <TextInput
          style={styles.input}
          placeholder="이름을 입력해주세요"
          placeholderTextColor={"gray"}
          value={name}
          onChangeText={setName}
        ></TextInput>
        <Pressable
          style={styles.button}
          onPress={() => {
            if (name === "") return;
            setUser([...user, newUser]);
            setName("");
          }}
        >
          <Text style={styles.buttonText}>추가하기</Text>
        </Pressable>
      </View>
      <FlatList
        data={user}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.inputDiv}>
            <Text style={styles.item}>{item.name}</Text>
            <Pressable
              style={[styles.button, { backgroundColor: "red" }]}
              onPress={() =>
                setUser((prev) => prev.filter((u) => u.id !== item.id))
              }
            >
              <Text style={styles.buttonText}>삭제</Text>
            </Pressable>
          </View>
        )}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    padding: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "black",
  },
  subTitle: {
    color: "gray",
  },
  button: {
    backgroundColor: "royalblue",
    padding: 15,
    borderRadius: 10,
    color: "white",
    height: 55,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  input: {
    width: 250,
    height: 50,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  item: {
    color: "white",
    fontSize: 20,
    padding: 15,
    backgroundColor: "#222222",
    marginBottom: 10,
    borderRadius: 10,
  },
  inputDiv: {
    flexDirection: "row",
    gap: 10,
  },
});
