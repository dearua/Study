import { colors } from "@/constants";
import { Image, StyleSheet, Text, View } from "react-native";

interface ProfileProps {
  nickname: string;
  imageUri?: string;
  caption?: string;
}

export default function Profile({ nickname, imageUri, caption }: ProfileProps) {
  return (
    <View style={styles.row}>
      <Image
        source={imageUri ? { uri: imageUri } : require("@/assets/images/default-avatar.png")}
        style={styles.avatar}
      />
      <View style={styles.details}>
        <Text style={styles.nickname}>{nickname}</Text>
        {caption && <Text style={styles.caption}>{caption}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.GRAY_300,
  },
  details: { flex: 1, gap: 4 },
  nickname: { fontSize: 15, fontWeight: "bold", color: colors.BLACK },
  caption: { fontSize: 14, color: colors.GRAY_600 },
});
