import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";

const CATEGORIES = [
  { label: "FOOD", value: "FOOD" },
  { label: "ENTERTAINMENT", value: "ENTERTAINMENT" },
  { label: "UTILITIES", value: "UTILITIES" },
];

const CategoryDropdown = ({ value, onValueChange, placeholder = "Select Category" }) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleSelect = (selectedValue) => {
    onValueChange(selectedValue);
    setIsVisible(false);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.optionItem}
      onPress={() => handleSelect(item.value)}
    >
      <Text style={styles.optionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  const getDisplayText = () => {
    if (value) {
      const selectedCategory = CATEGORIES.find(cat => cat.value === value);
      return selectedCategory ? selectedCategory.label : value;
    }
    return placeholder;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setIsVisible(true)}
      >
        <Text style={[styles.dropdownText, !value && styles.placeholderText]}>
          {getDisplayText()}
        </Text>
        <Text style={styles.arrow}>▼</Text>
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={CATEGORIES}
              keyExtractor={(item) => item.value}
              renderItem={renderItem}
              style={styles.optionsList}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default CategoryDropdown;

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  dropdownButton: {
    height: 30,
    borderWidth: 1,
    borderColor: "black",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    backgroundColor: "white",
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    color: "black",
  },
  placeholderText: {
    color: "#999",
  },
  arrow: {
    fontSize: 12,
    color: "black",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 8,
    minWidth: 200,
    maxHeight: 200,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  optionsList: {
    maxHeight: 150,
  },
  optionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 16,
    color: "black",
    textAlign: "center",
  },
});
