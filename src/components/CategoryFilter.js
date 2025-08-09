import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

const FILTER_OPTIONS = [
  { label: "All", value: "ALL", emoji: "📋" },
  { label: "Food", value: "FOOD", emoji: "🍽️" },
  { label: "Entertainment", value: "ENTERTAINMENT", emoji: "🎬" },
  { label: "Utilities", value: "UTILITIES", emoji: "⚡" },
];

const CategoryFilter = React.memo(({ selectedFilter, onFilterChange, totalCount }) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Filter by Category:</Text>
        <View style={styles.rightContainer}>
          {selectedFilter !== "ALL" && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => onFilterChange("ALL")}
            >
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          )}
          {totalCount !== undefined && (
            <Text style={styles.countText}>
              {totalCount} expense{totalCount !== 1 ? 's' : ''}
            </Text>
          )}
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {FILTER_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.filterButton,
              selectedFilter === option.value && styles.activeFilterButton,
            ]}
            onPress={() => onFilterChange(option.value)}
          >
            <View style={styles.filterContent}>
              <Text style={styles.emoji}>{option.emoji}</Text>
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === option.value && styles.activeFilterText,
                ]}
              >
                {option.label}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
});

CategoryFilter.displayName = 'CategoryFilter';

export default CategoryFilter;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    marginHorizontal: 5,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#495057",
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  clearButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    backgroundColor: "#dc3545",
    borderRadius: 12,
  },
  clearText: {
    fontSize: 11,
    color: "#ffffff",
    fontWeight: "600",
  },
  countText: {
    fontSize: 12,
    color: "#6c757d",
    fontWeight: "500",
  },
  filterContainer: {
    flexGrow: 0,
  },
  filterContent: {
    paddingHorizontal: 5,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#dee2e6",
    minWidth: 80,
    alignItems: "center",
  },
  filterContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  emoji: {
    fontSize: 16,
    marginRight: 6,
  },
  activeFilterButton: {
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },
  filterText: {
    fontSize: 14,
    color: "#6c757d",
    fontWeight: "500",
  },
  activeFilterText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
