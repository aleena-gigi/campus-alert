import { Stack } from "expo-router";
import "./globals.css";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="dashboard" />
      <Stack.Screen 
        name="scanner" 
        options={{ 
          presentation: "modal",
          animation: "slide_from_bottom"
        }} 
      />
    </Stack>
  );
}
