import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import { useState } from "react";
import { FlatList, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock Data
const GRADES = Array.from({ length: 12 }, (_, i) => (i + 1).toString());

const CLASSES = [
  { id: "1-A", name: "Class 1-A", grade: "1", division: "A", count: 25 },
  { id: "1-B", name: "Class 1-B", grade: "1", division: "B", count: 24 },
  { id: "2-A", name: "Class 2-A", grade: "2", division: "A", count: 28 },
  { id: "9-A", name: "Class 9-A", grade: "9", division: "A", count: 30 },
  { id: "10-A", name: "Class 10-A", grade: "10", division: "A", count: 35 },
  { id: "10-B", name: "Class 10-B", grade: "10", division: "B", count: 32 },
  { id: "10-C", name: "Class 10-C", grade: "10", division: "C", count: 33 },
  { id: "11-A", name: "Class 11-A", grade: "11", division: "A", count: 40 },
  { id: "12-A", name: "Class 12-A", grade: "12", division: "A", count: 38 },
];

const GROUPS = [
  { id: "Football", name: "Football Team", count: 15 },
  { id: "Choir", name: "School Choir", count: 20 },
  { id: "Debate", name: "Debate Club", count: 12 },
];

export default function ClassesScreen() {
  const [selectedGrade, setSelectedGrade] = useState("10");
  const [modalVisible, setModalVisible] = useState(false);

  const navigateToClass = (id: string) => {
    router.push(`/class/${id}/attendance` as Href);
  };

  const filteredClasses = CLASSES.filter((c) => c.grade === selectedGrade);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 bg-background-light dark:bg-background-dark px-4 pt-2">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">
              {new Date().toDateString()}
            </Text>
            <Text className="text-2xl font-bold text-navy-900 dark:text-white">
              Dashboard
            </Text>
          </View>
          <TouchableOpacity
            className="bg-surface-light dark:bg-surface-dark p-2 rounded-full border border-gray-200 dark:border-gray-700"
            onPress={() => router.push("/scanner" as Href)}
          >
            <Ionicons name="qr-code-outline" size={24} color="#1E3A8A" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Grade Selector Dropdown */}
          <View className="mb-6">
            <Text className="text-text-secondary-light dark:text-text-secondary-dark mb-2 font-medium">
              Select Grade
            </Text>
            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              className="flex-row justify-between items-center bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <Text className="text-lg font-bold text-navy-900 dark:text-white">
                Grade {selectedGrade}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          {/* Classes List */}
          <View className="mb-8">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-navy-900 dark:text-white">
                Divisions
              </Text>
              <Text className="text-text-secondary-light dark:text-text-secondary-dark">
                {filteredClasses.length} Found
              </Text>
            </View>
            
            {filteredClasses.length > 0 ? (
              <View className="space-y-4">
                {filteredClasses.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 flex-row justify-between items-center shadow-sm"
                    onPress={() => navigateToClass(item.id)}
                  >
                    <View className="flex-row items-center space-x-4">
                      <View className="w-12 h-12 bg-navy-100 rounded-full items-center justify-center">
                        <Text className="text-navy-900 font-bold text-lg">
                          {item.division}
                        </Text>
                      </View>
                      <View>
                        <Text className="text-lg font-bold text-navy-900 dark:text-white">
                          Division {item.division}
                        </Text>
                        <Text className="text-text-secondary-light dark:text-text-secondary-dark">
                          {item.count} Students
                        </Text>
                      </View>
                    </View>
                    <View className="bg-gray-50 dark:bg-gray-800 p-2 rounded-full">
                      <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View className="items-center justify-center py-8 bg-surface-light dark:bg-surface-dark rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                <Ionicons name="school-outline" size={48} color="#94A3B8" />
                <Text className="text-text-secondary-light dark:text-text-secondary-dark mt-2">
                  No divisions found for Grade {selectedGrade}
                </Text>
              </View>
            )}
          </View>

          {/* Activity Groups */}
          <Text className="text-xl font-bold text-navy-900 dark:text-white mb-4">
            Activity Groups
          </Text>
          <View className="space-y-4 mb-8">
            {GROUPS.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-gray-100 dark:border-gray-800 flex-row justify-between items-center shadow-sm"
                onPress={() => navigateToClass(item.id)}
              >
                <View className="flex-row items-center space-x-4">
                  <View className="w-12 h-12 bg-orange-100 rounded-full items-center justify-center">
                    <Ionicons name="basketball" size={24} color="#EA580C" />
                  </View>
                  <View>
                    <Text className="text-lg font-bold text-navy-900 dark:text-white">
                      {item.name}
                    </Text>
                    <Text className="text-text-secondary-light dark:text-text-secondary-dark">
                      {item.count} Members
                    </Text>
                  </View>
                </View>
                <View className="bg-gray-50 dark:bg-gray-800 p-2 rounded-full">
                  <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Grade Selection Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View className="flex-1 justify-end bg-black/50">
            <View className="bg-white dark:bg-gray-900 rounded-t-3xl p-6 h-[50%]">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-xl font-bold text-navy-900 dark:text-white">
                  Select Grade
                </Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color="#64748B" />
                </TouchableOpacity>
              </View>
              
              <FlatList
                data={GRADES}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className={`p-4 mb-2 rounded-xl flex-row justify-between items-center ${
                      selectedGrade === item
                        ? "bg-navy-50 dark:bg-navy-900/50 border border-navy-500"
                        : "bg-gray-50 dark:bg-gray-800"
                    }`}
                    onPress={() => {
                      setSelectedGrade(item);
                      setModalVisible(false);
                    }}
                  >
                    <Text className={`text-lg font-medium ${
                      selectedGrade === item
                        ? "text-navy-900 dark:text-white"
                        : "text-gray-700 dark:text-gray-300"
                    }`}>
                      Grade {item}
                    </Text>
                    {selectedGrade === item && (
                      <Ionicons name="checkmark-circle" size={24} color="#1E3A8A" />
                    )}
                  </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}
