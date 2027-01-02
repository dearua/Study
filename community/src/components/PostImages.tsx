import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PostImages({ urls }: { urls: string[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const { width, height } = useWindowDimensions();

  function open(index: number) {
    setZoom(1);
    setSelected(index);
  }

  return (
    <>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.thumbnails}>
        {urls.map((uri, index) => (
          <Pressable key={`${index}-${uri}`} accessibilityRole="button" accessibilityLabel={`이미지 ${index + 1} 확대`} onPress={() => open(index)}>
            <Image source={{ uri }} style={styles.thumbnail} />
          </Pressable>
        ))}
      </ScrollView>
      {selected !== null && (
        <Modal visible onRequestClose={() => setSelected(null)}>
          <SafeAreaView style={styles.viewer}>
            <View style={styles.toolbar}>
              <Pressable accessibilityRole="button" onPress={() => setSelected(null)}><Text style={styles.control}>닫기</Text></Pressable>
              <Text style={styles.control}>{selected + 1} / {urls.length}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="이미지 확대 또는 축소" onPress={() => setZoom(zoom === 1 ? 2 : 1)}>
                <Text style={styles.control}>{zoom === 1 ? "확대" : "축소"}</Text>
              </Pressable>
            </View>
            <ScrollView key={selected} style={styles.viewer}>
              <ScrollView horizontal>
                <Pressable onPress={() => setZoom(zoom === 1 ? 2 : 1)} accessibilityLabel="이미지 확대 또는 축소" accessibilityRole="button">
                  <Image source={{ uri: urls[selected] }} style={{ width: width * zoom, height: height * 0.68 * zoom }} resizeMode="contain" />
                </Pressable>
              </ScrollView>
            </ScrollView>
            <View style={styles.toolbar}>
              <Pressable accessibilityRole="button" disabled={selected === 0} onPress={() => open(selected - 1)}>
                <Text style={[styles.control, selected === 0 && styles.disabled]}>이전</Text>
              </Pressable>
              <Pressable accessibilityRole="button" disabled={selected === urls.length - 1} onPress={() => open(selected + 1)}>
                <Text style={[styles.control, selected === urls.length - 1 && styles.disabled]}>다음</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  thumbnails: { gap: 8, paddingVertical: 8 },
  thumbnail: { width: 160, height: 130, borderRadius: 8, backgroundColor: "#eee" },
  viewer: { flex: 1, backgroundColor: "#111" },
  toolbar: { flexDirection: "row", justifyContent: "space-between", padding: 16 },
  control: { color: "white", padding: 8 },
  disabled: { opacity: 0.35 },
});
