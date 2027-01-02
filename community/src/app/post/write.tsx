import AuthRoute from "@/components/AuthRoute";
import PostEditor from "@/components/PostEditor";

export default function WritePostScreen() {
  return <AuthRoute><PostEditor /></AuthRoute>;
}
