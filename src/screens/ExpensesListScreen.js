import { View, Text, StyleSheet, FlatList } from "react-native";
import ExpenseCard from "../components/ExpenseCard";

const ExpensesListScreen = ({ expensesList }) => {
  const renderItem = ({ item }) => <ExpenseCard data={item} />;

  // Reverse the list to show most recent items first
  const reversedExpensesList = [...(expensesList || [])].reverse();

  return (
    <View style={styles.container}>
      <FlatList
        data={reversedExpensesList}
        keyExtractor={(item, index) => `${item.expenseCreatedTime}-${index}`}
        renderItem={renderItem}
      />
    </View>
  );
};

export default ExpensesListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 6,
  },
});
