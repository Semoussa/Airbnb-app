import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Stack } from "expo-router";
export default function RootNavigation() {
  const { userToken } = useContext(AuthContext);
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!userToken}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={userToken}>
        <Stack.Screen name="main" />
      </Stack.Protected>
    </Stack>
  );
}
