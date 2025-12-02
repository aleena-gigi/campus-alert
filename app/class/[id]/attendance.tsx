import { Ionicons } from "@expo/vector-icons";
import { Href, router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, FlatList, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock Data (Expanded)
const ALL_STUDENTS = [
  { id: "1", name: "Aarav Patel", class: "10-A", group: "Football" },
  { id: "2", name: "Diya Sharma", class: "10-A", group: "Choir" },
  { id: "3", name: "Rohan Gupta", class: "10-B", group: "Football" },
  { id: "4", name: "Ananya Singh", class: "10-A", group: "None" },
  { id: "5", name: "Vihaan Kumar", class: "10-B", group: "None" },
];

export default function AttendanceScreen() {
  const params = useLocalSearchParams();
  const { id } = params; // Class ID or Group ID

  const [students, setStudents] = useState<typeof ALL_STUDENTS>([]);
  const [filteredStudents, setFilteredStudents] = useState<typeof ALL_STUDENTS>([]);
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  
  // Initialize mode based on time
  const [mode, setMode] = useState<"arrival" | "departure">(() => {
    const hour = new Date().getHours();
    return hour >= 10 ? "departure" : "arrival";
  });
  
  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    // Filter students based on selection
    // In a real app, fetch students for this class/group ID
    // For mock, we just show all or filter if we had more data structure
    setStudents(ALL_STUDENTS);
    setFilteredStudents(ALL_STUDENTS);
  }, [id]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredStudents(students);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      setFilteredStudents(
        students.filter(
          (s) =>
            s.name.toLowerCase().includes(lowerQuery) ||
            s.id.toLowerCase().includes(lowerQuery)
        )
      );
    }
  }, [searchQuery, students]);

  const toggleMode = () => {
    setMode((prev) => (prev === "arrival" ? "departure" : "arrival"));
  };

  // Reset actions when selection changes to empty
  useEffect(() => {
    if (selectedStudents.size === 0) {
      setShowActions(false);
    }
  }, [selectedStudents]);

  const toggleSelection = (studentId: string) => {
    const newSelected = new Set(selectedStudents);
    if (newSelected.has(studentId)) {
      newSelected.delete(studentId);
    } else {
      newSelected.add(studentId);
    }
    setSelectedStudents(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedStudents.size === filteredStudents.length) {
      setSelectedStudents(new Set());
    } else {
      setSelectedStudents(new Set(filteredStudents.map((s) => s.id)));
    }
  };

  const handleAction = (action: "present" | "absent" | "depart") => {
    Alert.alert(
      "Confirm Action",
      `Mark ${selectedStudents.size} students as ${action}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Confirm", 
          onPress: () => {
            // TODO: API Call
            Alert.alert("Success", "Attendance updated successfully");
            setSelectedStudents(new Set());
            setShowActions(false);
            router.back();
          } 
        }
      ]
    );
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
              ID: {item.id}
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
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <TouchableOpacity onPress={() => router.replace("/home/classes" as Href)} className="mr-4">
              <Ionicons name="arrow-back" size={24} color="#1E3A8A" />
            </TouchableOpacity>
            <View>
              <Text className="text-2xl font-bold text-navy-900 dark:text-white">
                {id} Attendance
              </Text>
              <Text className="text-text-secondary-light dark:text-text-secondary-dark">
                {students.length} Students • {mode === "arrival" ? "Arrival" : "Departure"}
              </Text>
            </View>
          </View>
          
          <Switch
            trackColor={{ false: "#767577", true: "#1E3A8A" }}
            thumbColor={mode === "departure" ? "#ffffff" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleMode}
            value={mode === "departure"}
            style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
          />
        </View>

        {/* Search Bar */}
        <View className="mb-4">
          <View className="flex-row items-center bg-surface-light dark:bg-surface-dark rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700">
            <Ionicons name="search" size={20} color="#94A3B8" />
            <TextInput
              className="flex-1 ml-3 text-navy-900 dark:text-white"
              placeholder="Search students..."
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons name="close-circle" size={20} color="#94A3B8" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Toolbar */}
        <View className="flex-row justify-between items-center mb-4">
          <TouchableOpacity onPress={toggleSelectAll} className="flex-row items-center">
            <Ionicons 
              name={selectedStudents.size === students.length && students.length > 0 ? "checkbox" : "square-outline"} 
              size={24} 
              color="#1E3A8A" 
            />
            <Text className="ml-2 text-navy-900 dark:text-white font-medium">Select All</Text>
          </TouchableOpacity>
          <Text className="text-gray-500">
            {selectedStudents.size} selected
          </Text>
        </View>

        {/* List */}
        <FlatList
          data={filteredStudents}
          renderItem={renderStudentItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        />

        {/* Action Bar */}
        {selectedStudents.size > 0 && (
          <View className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 p-5 border-t border-gray-200 dark:border-gray-800 shadow-2xl rounded-t-[32px]">
            {!showActions ? (
              <TouchableOpacity 
                className="w-full bg-navy-900 py-4 rounded-2xl items-center flex-row justify-center shadow-lg active:bg-navy-800"
                onPress={() => setShowActions(true)}
              >
                <Text className="text-white font-bold text-lg mr-2">Proceed ({selectedStudents.size})</Text>
                <Ionicons name="arrow-forward-circle" size={24} color="white" />
              </TouchableOpacity>
            ) : (
              <View className="flex-col relative">
                {/* Close Button */}
                <TouchableOpacity 
                  className="absolute top-0 right-0 z-10"
                  onPress={() => setShowActions(false)}
                >
                  <View className="bg-gray-100 dark:bg-gray-800 rounded-full p-2">
                    <Ionicons name="close" size={20} color="#64748B" />
                  </View>
                </TouchableOpacity>

                {/* Handle Bar */}
                <View className="items-center mb-6">
                  <View className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full" />
                </View>

                <Text className="text-center text-xl font-bold text-navy-900 dark:text-white mb-6">
                  Mark {selectedStudents.size} Students
                </Text>
                
                {mode === "arrival" ? (
                  <View className="flex-row space-x-4 mb-12 gap-4">
                    <TouchableOpacity 
                      className="flex-1 bg-red-50 dark:bg-red-900/20 py-5 rounded-3xl flex-row items-center justify-center border-2 border-red-100 dark:border-red-800 active:bg-red-100"
                      onPress={() => handleAction("absent")}
                    >
                      <View className="bg-red-100 dark:bg-red-900/40 p-2 rounded-full mr-3">
                        <Ionicons name="close" size={24} color="#EF4444" />
                      </View>
                      <Text className="text-red-600 dark:text-red-400 font-bold text-lg">Absent</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      className="flex-1 bg-green-50 dark:bg-green-900/20 py-5 rounded-3xl flex-row items-center justify-center border-2 border-green-100 dark:border-green-800 active:bg-green-100"
                      onPress={() => handleAction("present")}
                    >
                      <View className="bg-green-100 dark:bg-green-900/40 p-2 rounded-full mr-3">
                        <Ionicons name="checkmark" size={24} color="#22C55E" />
                      </View>
                      <Text className="text-green-600 dark:text-green-400 font-bold text-lg">Present</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity 
                    className="w-full bg-navy-900 py-5 rounded-3xl items-center justify-center flex-row shadow-lg active:bg-navy-800 mb-4"
                    onPress={() => handleAction("depart")}
                  >
                    <Ionicons name="log-out-outline" size={28} color="white" style={{ marginRight: 12 }} />
                    <Text className="text-white font-bold text-xl">Notify Departure</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
