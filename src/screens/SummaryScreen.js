import { View, Text, StyleSheet } from "react-native";

const SummaryScreen = ({ getExpenseSummary }) => {
  const { food, utilities, entertainment, totalExpenses } = getExpenseSummary();

  return (
    <View style={styles.container}>
      <Text>{`Total Expenses: ${totalExpenses}`}</Text>
      <Text>{`Food Expenses: ${food}`}</Text>
      <Text>{`Utilities Expenses: ${utilities}`}</Text>
      <Text>{`Entertainment Expenses: ${entertainment}`}</Text>
    </View>
  );
};

export default SummaryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 3,
  },
});
