import React from "react";
import { Text, StyleSheet, TouchableOpacity } from "react-native";

const Button = React.memo(({ text, onPress }) => {
  return (
    <TouchableOpacity style={styles.buttonStyle} onPress={onPress}>
      <Text>{text}</Text>
    </TouchableOpacity>
  );
});

Button.displayName = 'Button';

export default Button;

const styles = StyleSheet.create({
  container: {},
  buttonStyle: {
    height: 30,
    width: 100,
    borderWidth: 1,
    borderColor: "black",
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
