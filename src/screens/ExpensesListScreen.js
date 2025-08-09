import React, { useMemo, useCallback, useState } from "react";
import { View, StyleSheet, FlatList, Text } from "react-native";
import ExpenseCard from "../components/ExpenseCard";
import CategoryFilter from "../components/CategoryFilter";

const ExpensesListScreen = React.memo(({ expensesList }) => {
  const [selectedFilter, setSelectedFilter] = useState("ALL");

  // Memoize the renderItem function to prevent recreation on every render
  const renderItem = useCallback(({ item }) => <ExpenseCard data={item} />, []);

  // Memoize the filter change handler
  const handleFilterChange = useCallback((filter) => {
    setSelectedFilter(filter);
  }, []);

  // Memoize the filtered and reversed list
  const filteredAndReversedExpensesList = useMemo(() => {
    let filteredList = expensesList || [];

    // Apply category filter
    if (selectedFilter !== "ALL") {
      filteredList = filteredList.filter(item => item.category === selectedFilter);
    }

    // Reverse to show most recent first
    return [...filteredList].reverse();
  }, [expensesList, selectedFilter]);

  return (
    <View style={styles.container}>
      <CategoryFilter
        selectedFilter={selectedFilter}
        onFilterChange={handleFilterChange}
        totalCount={filteredAndReversedExpensesList.length}
      />
      {filteredAndReversedExpensesList.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {selectedFilter === "ALL"
              ? "No expenses found. Add your first expense!"
              : `No expenses found for ${selectedFilter.toLowerCase()} category.`
            }
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredAndReversedExpensesList}
          keyExtractor={(item, index) => `${item.expenseCreatedTime}-${index}`}
          renderItem={renderItem}
          style={styles.list}
        />
      )}
    </View>
  );
});

ExpensesListScreen.displayName = 'ExpensesListScreen';

export default ExpensesListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 6,
  },
  list: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#6c757d",
    textAlign: "center",
    lineHeight: 24,
  },
});
