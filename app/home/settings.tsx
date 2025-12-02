import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GlobalSettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    // TODO: Implement logout logic
    router.replace("/login" as Href);
  };

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark px-4 pt-2">
      <View className="mb-6">
        <Text className="text-2xl font-bold text-navy-900 dark:text-white">
          Settings
        </Text>
        <Text className="text-text-secondary-light dark:text-text-secondary-dark">
          Manage app preferences and subscription
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Subscription Card */}
        <View className="bg-navy-900 p-6 rounded-2xl mb-6 shadow-lg">
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="text-navy-200 text-sm font-medium mb-1">
                Subscription Balance
              </Text>
              <Text className="text-white text-3xl font-bold">₹ 2,450</Text>
            </View>
            <View className="bg-white/20 p-2 rounded-lg">
              <Ionicons name="wallet-outline" size={24} color="white" />
            </View>
          </View>
          <View className="mt-4 pt-4 border-t border-white/10 flex-row justify-between items-center">
            <Text className="text-navy-100 text-sm">
              ~ 4,900 messages left
            </Text>
            <TouchableOpacity className="bg-white px-3 py-1 rounded-full">
              <Text className="text-navy-900 text-xs font-bold">Top Up</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Preferences */}
        <View className="bg-surface-light dark:bg-surface-dark rounded-xl mb-6 overflow-hidden border border-gray-100 dark:border-gray-800">
          <View className="p-4 border-b border-gray-100 dark:border-gray-800">
            <Text className="text-text-primary-light dark:text-text-primary-dark font-semibold text-lg">
              App Preferences
            </Text>
          </View>

          <View className="p-4 flex-row items-center justify-between border-b border-gray-100 dark:border-gray-800">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center mr-3">
                <Ionicons name="notifications-outline" size={18} color="#64748B" />
              </View>
              <Text className="text-text-primary-light dark:text-text-primary-dark font-medium">
                Push Notifications
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: "#cbd5e1", true: "#1e3a8a" }}
            />
          </View>

          <View className="p-4 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center mr-3">
                <Ionicons name="moon-outline" size={18} color="#64748B" />
              </View>
              <Text className="text-text-primary-light dark:text-text-primary-dark font-medium">
                Dark Mode
              </Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: "#cbd5e1", true: "#1e3a8a" }}
            />
          </View>
        </View>

        {/* Support */}
        <View className="bg-surface-light dark:bg-surface-dark rounded-xl mb-6 overflow-hidden border border-gray-100 dark:border-gray-800">
          <View className="p-4 border-b border-gray-100 dark:border-gray-800">
            <Text className="text-text-primary-light dark:text-text-primary-dark font-semibold text-lg">
              Support
            </Text>
          </View>

          <TouchableOpacity className="p-4 flex-row items-center justify-between border-b border-gray-100 dark:border-gray-800">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center mr-3">
                <Ionicons name="help-circle-outline" size={18} color="#64748B" />
              </View>
              <Text className="text-text-primary-light dark:text-text-primary-dark font-medium">
                Help Center
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity className="p-4 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full items-center justify-center mr-3">
                <Ionicons name="information-circle-outline" size={18} color="#64748B" />
              </View>
              <Text className="text-text-primary-light dark:text-text-primary-dark font-medium">
                About App
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl flex-row items-center justify-center mb-8 border border-red-100 dark:border-red-900/50"
        >
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text className="text-danger font-bold ml-2">Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
