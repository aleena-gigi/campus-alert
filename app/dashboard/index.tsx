import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock Data
const STUDENTS = [
  { id: "1", name: "Aarav Patel", class: "10-A", status: "pending" },
  { id: "2", name: "Diya Sharma", class: "10-B", status: "pending" },
  { id: "3", name: "Rohan Gupta", class: "9-A", status: "pending" },
  { id: "4", name: "Ananya Singh", class: "11-C", status: "pending" },
  { id: "5", name: "Vihaan Kumar", class: "12-A", status: "pending" },
];

export default function HomeScreen() {
  const [mode, setMode] = useState<"arrival" | "departure">("arrival");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Auto-switch logic based on time (10:00 AM)
    const hour = currentTime.getHours();
    if (hour >= 10) {
      setMode("departure");
    } else {
      setMode("arrival");
    }
  }, []);

  const renderStudentItem = ({ item }: { item: typeof STUDENTS[0] }) => (
    <View className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl mb-3 flex-row items-center justify-between shadow-sm border border-gray-100 dark:border-gray-800">
      <View className="flex-row items-center space-x-3">
        <View className="h-10 w-10 bg-gray-200 rounded-full items-center justify-center">
          <Text className="text-gray-600 font-bold">{item.name.charAt(0)}</Text>
        </View>
        <View>
          <Text className="text-text-primary-light dark:text-text-primary-dark font-semibold text-lg">
            {item.name}
          </Text>
          <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
            Class: {item.class}
          </Text>
        </View>
      </View>
      
      <TouchableOpacity
        className={`px-4 py-2 rounded-lg ${
          mode === "arrival" ? "bg-success" : "bg-navy-600"
        }`}
        onPress={() => {
          // TODO: Implement mark attendance logic
          alert(`Marked ${mode} for ${item.name}`);
        }}
      >
        <Text className="text-white font-medium">
          {mode === "arrival" ? "Arrived" : "Depart"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark px-4 pt-2">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-6">
        <View>
          <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">
            {currentTime.toDateString()}
          </Text>
          <Text className="text-2xl font-bold text-navy-900 dark:text-white">
            Dashboard
          </Text>
        </View>
        <TouchableOpacity 
          className="bg-surface-light dark:bg-surface-dark p-2 rounded-full border border-gray-200 dark:border-gray-700"
          onPress={() => router.push("/scanner")}
        >
          <Ionicons name="qr-code-outline" size={24} color="#1E3A8A" />
        </TouchableOpacity>
      </View>

      {/* Mode Indicator */}
      <View className={`p-4 rounded-xl mb-6 ${
        mode === "arrival" ? "bg-success-light/20" : "bg-navy-100"
      }`}>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center space-x-2">
            <Ionicons 
              name={mode === "arrival" ? "sunny" : "moon"} 
              size={24} 
              color={mode === "arrival" ? "#16a34a" : "#1e3a8a"} 
            />
            <Text className={`font-bold text-lg ${
              mode === "arrival" ? "text-success-dark" : "text-navy-900"
            }`}>
              {mode === "arrival" ? "Arrival Mode" : "Departure Mode"}
            </Text>
          </View>
          <View className="bg-white/50 px-3 py-1 rounded-full">
            <Text className="text-xs font-medium text-gray-700">
              Auto-set
            </Text>
          </View>
        </View>
        <Text className="text-gray-600 mt-2 text-sm">
          {mode === "arrival" 
            ? "Marking students as they enter the campus." 
            : "Marking students as they leave the campus."}
        </Text>
      </View>

      {/* Student List */}
      <View className="flex-1">
        <Text className="text-text-primary-light dark:text-text-primary-dark font-bold text-xl mb-4">
          Students
        </Text>
        <FlatList
          data={STUDENTS}
          renderItem={renderStudentItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}
