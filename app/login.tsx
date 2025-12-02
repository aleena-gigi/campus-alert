import { Href, router } from "expo-router";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const handleLogin = () => {
    // TODO: Implement actual authentication logic
    router.replace("/home/classes" as Href);
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark justify-center px-6">
      <View className="items-center mb-10">
        <View className="h-24 w-24 bg-navy-900 rounded-full items-center justify-center mb-4">
          <Text className="text-white text-3xl font-bold">CA</Text>
        </View>
        <Text className="text-3xl font-bold text-navy-900 dark:text-white">
          Campus Alert
        </Text>
        <Text className="text-text-secondary-light dark:text-text-secondary-dark mt-2">
          Teacher & Supervisor Portal
        </Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-text-primary-light dark:text-text-primary-dark mb-2 font-medium">
            Email / ID
          </Text>
          <TextInput
            className="w-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-text-primary-light dark:text-text-primary-dark"
            placeholder="Enter your ID"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View>
          <Text className="text-text-primary-light dark:text-text-primary-dark mb-2 font-medium">
            Password
          </Text>
          <TextInput
            className="w-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-text-primary-light dark:text-text-primary-dark"
            placeholder="Enter your password"
            placeholderTextColor="#94A3B8"
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          className="w-full bg-navy-900 py-4 rounded-lg items-center mt-6 active:bg-navy-800"
        >
          <Text className="text-white font-bold text-lg">Login</Text>
        </TouchableOpacity>
      </View>

      <View className="mt-8 items-center">
        <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
          Forgot your password? Contact Admin
        </Text>
      </View>
    </SafeAreaView>
  );
}
