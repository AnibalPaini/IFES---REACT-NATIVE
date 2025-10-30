import React from "react";
import { StyleSheet, Text, TextInput, View, Image, ToastAndroid } from "react-native";
import Form from "@/components/Form";

const Login = () => {
  const handlerLogin = () => {
    ToastAndroid.show("Inicio correcto", ToastAndroid.SHORT);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sistema de registro de alumnos.</Text>
      <Form title="Iniciar sesión" onSubmit={handlerLogin}>
        <Image
          style={styles.image}
          source={require("../../assets/images/icon.png")}
        />
        <TextInput style={styles.input} placeholder="Correo electrónico" />
        <TextInput
          secureTextEntry={true}
          style={styles.input}
          placeholder="Contraseña"
        />
      </Form>
    </View>
  );
};

export default Login;


const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    flex: 1,
    padding: 5,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: 250,
  },
  image:{
    width:100,
    height:100,
    marginBottom:20,
  }
});