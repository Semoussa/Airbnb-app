import { Stack } from "expo-router";
import AuthContextProvider, { AuthContext } from "../context/AuthContext";
import RootNavigation from "../navigation/RootNavigation";
export default function RootLayout() {
  return (
    <AuthContextProvider screenOptions={{ headerShown: false }}>
      <RootNavigation />
    </AuthContextProvider>
  );
}
