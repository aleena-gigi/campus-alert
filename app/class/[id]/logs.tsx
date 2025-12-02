import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock Data for History
const HISTORY_LOGS = [
  {
    id: "1",
    studentName: "Aarav Patel",
    type: "arrival",
    timestamp: "08:30 AM",
    date: "Today",
    status: "sent",
  },
  {
    id: "2",
    studentName: "Diya Sharma",
    type: "arrival",
    timestamp: "08:32 AM",
    date: "Today",
    status: "sent",
  },
  {
    id: "3",
    studentName: "Rohan Gupta",
    type: "departure",
    timestamp: "04:15 PM",
    date: "Yesterday",
    status: "sent",
  },
  {
    id: "4",
    studentName: "Ananya Singh",
    type: "departure",
    timestamp: "04:20 PM",
    date: "Yesterday",
    status: "failed",
  },
];

export default function LogsScreen() {
  const { id } = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLogs = HISTORY_LOGS.filter((log) =>
    log.studentName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderLogItem = ({ item }: { item: typeof HISTORY_LOGS[0] }) => (
    <View className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl mb-3 flex-row items-center justify-between border border-gray-100 dark:border-gray-800">
      <View className="flex-row items-center space-x-3">
        <View
          className={`h-10 w-10 rounded-full items-center justify-center ${
            item.type === "arrival" ? "bg-success-light/20" : "bg-navy-100"
          }`}
        >
          <Ionicons
            name={item.type === "arrival" ? "enter-outline" : "exit-outline"}
            size={20}
            color={item.type === "arrival" ? "#16a34a" : "#1e3a8a"}
          />
        </View>
        <View>
          <Text className="text-text-primary-light dark:text-text-primary-dark font-semibold text-base">
            {item.studentName}
          </Text>
          <Text className="text-text-secondary-light dark:text-text-secondary-dark text-xs">
            {item.date} • {item.timestamp}
          </Text>
        </View>
      </View>

      <View className="items-end">
        <Text
          className={`text-xs font-medium px-2 py-1 rounded-full ${
            item.status === "sent"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {item.status === "sent" ? "Sent" : "Failed"}
        </Text>
        <Text className="text-xs text-gray-400 mt-1 capitalize">
          {item.type}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark px-4 pt-2">
      <View className="mb-6">
        <Text className="text-2xl font-bold text-navy-900 dark:text-white">
          {id} Log Book
        </Text>
        <Text className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
          History of notifications sent
        </Text>

        {/* Search Bar */}
        <View className="flex-row items-center bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3">
          <Ionicons name="search" size={20} color="#94A3B8" />
          <TextInput
            className="flex-1 ml-3 text-text-primary-light dark:text-text-primary-dark"
            placeholder="Search by student name..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Ionicons
              name="close-circle"
              size={20}
              color="#94A3B8"
              onPress={() => setSearchQuery("")}
            />
          )}
        </View>
      </View>

      <FlatList
        data={filteredLogs}
        renderItem={renderLogItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}
