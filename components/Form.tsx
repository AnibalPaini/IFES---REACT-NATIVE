import React from 'react'
import { View, Text, StyleSheet, Button } from 'react-native'

interface FormProps {
  title: string;
  children?: React.ReactNode;
  onSubmit?: () => void;
  buttonText: string;
}

const Form: React.FC<FormProps> = ({ title, children, onSubmit, buttonText }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.formContainer}>
        {children}
      </View>
      <Button title={buttonText} onPress={onSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    width: '100%',
    maxWidth: 600,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  formContainer: {
    gap: 10, 
    marginBottom: 15,
  },
});


export default Form