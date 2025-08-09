import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { formatDateFromNow } from "../utils/utils";
const ExpenseCard = ({ data }) => {
  const { amount, category, description, expenseCreatedTime } = data || {};
  return (
    <View style={styles.cardStyle}>
      <Text style={styles.textStyle}>{description}</Text>
      <Text style={styles.textStyle}>{amount}</Text>
      <Text style={styles.textStyle}>{category}</Text>
      <Text style={styles.textStyle}>
        {formatDateFromNow(expenseCreatedTime)}
      </Text>
    </View>
  );
};

export default ExpenseCard;

const styles = StyleSheet.create({
  textStyle: {
    flex: 1,
  },
  cardStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
