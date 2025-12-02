import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScannerScreen() {
  // TODO: Install expo-camera and implement QR scanning
  // npx expo install expo-camera

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 items-center justify-center">
        <View className="w-64 h-64 border-2 border-white rounded-xl items-center justify-center bg-white/10">
          <Ionicons name="qr-code-outline" size={100} color="white" />
          <Text className="text-white mt-4 font-medium">
            Camera Placeholder
          </Text>
        </View>
        <Text className="text-white/70 mt-8 text-center px-10">
          Align QR code within the frame to scan student ID card.
        </Text>
      </View>

      {/* Overlay Controls */}
      <View className="absolute top-12 left-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-black/50 p-2 rounded-full"
        >
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View className="absolute bottom-12 w-full items-center">
        <TouchableOpacity
          className="bg-white px-6 py-3 rounded-full"
          onPress={() => {
            // Simulate successful scan
            router.back();
            alert("Simulated Scan: Student ID 12345");
          }}
        >
          <Text className="text-black font-bold">Simulate Scan</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
