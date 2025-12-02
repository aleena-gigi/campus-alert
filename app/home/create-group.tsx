import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock Students for Selection
const ALL_STUDENTS = [
  { id: "1", name: "Aarav Patel", class: "10-A" },
  { id: "2", name: "Diya Sharma", class: "10-A" },
  { id: "3", name: "Rohan Gupta", class: "10-B" },
  { id: "4", name: "Ananya Singh", class: "10-A" },
  { id: "5", name: "Vihaan Kumar", class: "10-B" },
];

export default function CreateGroupScreen() {
  const [groupName, setGroupName] = useState("");
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());

  const toggleSelection = (studentId: string) => {
    const newSelected = new Set(selectedStudents);
    if (newSelected.has(studentId)) {
      newSelected.delete(studentId);
    } else {
      newSelected.add(studentId);
    }
    setSelectedStudents(newSelected);
  };

  const handleCreate = () => {
    if (!groupName.trim()) {
      Alert.alert("Error", "Please enter a group name");
      return;
    }
    if (selectedStudents.size === 0) {
      Alert.alert("Error", "Please select at least one student");
      return;
    }

    // TODO: API Call to create group
    Alert.alert("Success", `Group "${groupName}" created with ${selectedStudents.size} students.`);
    // Navigate back or to the new group
    router.replace("/home/classes" as Href);
  };

  const renderStudentItem = ({ item }: { item: typeof ALL_STUDENTS[0] }) => {
    const isSelected = selectedStudents.has(item.id);
    return (
      <TouchableOpacity
        onPress={() => toggleSelection(item.id)}
        className={`p-4 rounded-xl mb-3 flex-row items-center justify-between border ${
          isSelected
            ? "bg-navy-50 border-navy-500 dark:bg-navy-900/50 dark:border-navy-400"
            : "bg-surface-light dark:bg-surface-dark border-gray-100 dark:border-gray-800"
        }`}
      >
        <View className="flex-row items-center space-x-4">
          {/* Improved Checkbox UI */}
          <View className={`w-8 h-8 rounded-full border-2 items-center justify-center ${
            isSelected ? "bg-navy-500 border-navy-500" : "border-gray-300 bg-white dark:bg-gray-800"
          }`}>
            {isSelected && <Ionicons name="checkmark" size={20} color="white" />}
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
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-background-light dark:bg-background-dark px-4 pt-2">
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <Text className="text-2xl font-bold text-navy-900 dark:text-white">
            Create New Group
          </Text>
        </View>

        {/* Group Name Input */}
        <View className="mb-6">
          <Text className="text-text-secondary-light dark:text-text-secondary-dark mb-2 font-medium">
            Group Name
          </Text>
          <TextInput
            className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-gray-200 dark:border-gray-700 text-navy-900 dark:text-white"
            placeholder="Enter group name (e.g., Football Team)"
            placeholderTextColor="#94A3B8"
            value={groupName}
            onChangeText={setGroupName}
          />
        </View>

        {/* Student Selection */}
        <Text className="text-text-secondary-light dark:text-text-secondary-dark mb-4 font-medium">
          Select Students
        </Text>
        <FlatList
          data={ALL_STUDENTS}
          renderItem={renderStudentItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />

        {/* Create Button */}
        <View className="absolute bottom-6 left-4 right-4">
          <TouchableOpacity
            className="bg-navy-900 p-4 rounded-xl items-center shadow-lg"
            onPress={handleCreate}
          >
            <Text className="text-white font-bold text-lg">Create Group</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
