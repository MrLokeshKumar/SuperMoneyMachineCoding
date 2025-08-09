import { View, StyleSheet, SafeAreaView } from "react-native";
import ExpensesListScreen from "./screens/ExpensesListScreen";
import SummaryScreen from "./screens/SummaryScreen";
import Header from "./screens/Header";
import { useExpense } from "./hooks/useExpense";

const ExpenseTrackerApp = () => {
  const expenseData = useExpense();
  const {
    onChangeAmount,
    onChangeCategory,
    onChangeDescription,
    onAddExpense,
    category,
    amount,
    description,
    expensesList,
    getExpenseSummary,
  } = expenseData || {};

  return (
    <SafeAreaView style={styles.container}>
      <Header
        onChangeAmount={onChangeAmount}
        onChangeCategory={onChangeCategory}
        onChangeDescription={onChangeDescription}
        onAddExpense={onAddExpense}
        category={category}
        amount={amount}
        description={description}
      />
      <ExpensesListScreen expensesList={expensesList} />
      <SummaryScreen getExpenseSummary={getExpenseSummary} />
    </SafeAreaView>
  );
};

export default ExpenseTrackerApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 16,
  },
});
