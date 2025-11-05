import React from "react";
import { StyleSheet, TextInput, View, Text  } from "react-native";

type InputProps = {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  label?: string;
  password?: boolean;
};

const Input: React.FC<InputProps> = ({ value, onChangeText, placeholder, label, password, ...rest }) => {
  return (
    <View>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={password}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    width: '100%',
  },
  label: {
    marginBottom: 5,
    fontWeight: "bold",
  },
});

export default Input;
