import React from "react";
import { StyleSheet, TextInput, Text } from "react-native";

const InputText = React.memo(({ title, onChangeText, value }) => {
  return (
    <>
      <Text>{title}</Text>
      <TextInput
        placeholder={title}
        value={value}
        onChangeText={onChangeText}
        style={styles.textInputStyle}
      />
    </>
  );
});

export default InputText;

const styles = StyleSheet.create({
  container: {
    // flex: 3,
  },
  textInputStyle: {
    height: 30,
    borderWidth: 1,
    borderColor: "black",
    marginBottom: 10,
    marginTop: 5
  },
});
