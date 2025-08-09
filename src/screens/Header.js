import React from "react";
import { View, StyleSheet } from "react-native";
import InputText from "../components/InputText";
import Button from "../components/Button";
import CategoryDropdown from "../components/CategoryDropdown";

const Header = React.memo(({
  onChangeAmount,
  onChangeCategory,
  onChangeDescription,
  onAddExpense,
  category,
  amount,
  description,
}) => {
  return (
    <View style={styles.container}>
      {/* <Text>{"Header "}</Text> */}
      <InputText
        title={"Description"}
        onChangeText={onChangeDescription}
        value={description}
      />
      <InputText
        title={"Amount"}
        onChangeText={onChangeAmount}
        value={amount}
      />
      <CategoryDropdown
        value={category}
        onValueChange={onChangeCategory}
        placeholder="Select Category"
      />
      <Button text={"Add Expense"} onPress={onAddExpense} />
    </View>
  );
});

Header.displayName = 'Header';

export default Header;

const styles = StyleSheet.create({
  container: {
    // flex: 3,
  },
});
