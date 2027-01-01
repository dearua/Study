import AuthRoute from "@/components/AuthRoute";
import Profile from "@/components/Profile";
import { api } from "@/api/auth";
import { useProfile } from "@/hooks/useAuth";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MyScreen() {
  const { data: profile } = useProfile();

  return (
    <AuthRoute>
      <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
        {profile && (
          <Profile
            nickname={profile.nickname}
            imageUri={profile.imageUri ? new URL(profile.imageUri, api.defaults.baseURL).href : undefined}
            caption="내 프로필"
          />
        )}
      </SafeAreaView>
    </AuthRoute>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, padding: 16 } });
