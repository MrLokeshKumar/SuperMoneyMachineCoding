import React from "react";
import { View, Text, StyleSheet } from "react-native";

const SummaryScreen = React.memo(({ expenseSummaryData }) => {
  const { food, utilities, entertainment, totalExpenses } = expenseSummaryData || {};

  return (
    <View style={styles.container}>
      <Text>{`Total Expenses: ${totalExpenses || 0}`}</Text>
      <Text>{`Food Expenses: ${food || 0}`}</Text>
      <Text>{`Utilities Expenses: ${utilities || 0}`}</Text>
      <Text>{`Entertainment Expenses: ${entertainment || 0}`}</Text>
    </View>
  );
});

SummaryScreen.displayName = 'SummaryScreen';

export default SummaryScreen;

const styles = StyleSheet.create({
  container: {
    // flex: 3,
  },
});
