import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FlexboxScreen() {
  return (
    <SafeAreaView edges={["left", "right", "bottom"]} style={styles.screen}>
      <Stack.Screen options={{ title: "Flexbox 실습" }} />
      <View style={styles.row}>
        <View style={[styles.box, styles.firstBox]}>
          <Text>컨테이너 1</Text>
        </View>
        <View style={[styles.box, styles.secondBox]}>
          <Text>컨테이너 2</Text>
          <Text>가로축 정렬</Text>
          <Text>alignItems: center</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  box: {
    flex: 1,
    minHeight: 120,
    justifyContent: "center",
    alignItems: "center",
  },
  firstBox: {
    backgroundColor: "#dbeafe",
  },
  secondBox: {
    backgroundColor: "#fde68a",
  },
});
