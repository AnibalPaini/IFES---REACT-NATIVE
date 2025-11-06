import Form from "@/components/Form";
import Input from "@/components/Input";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import { StyleSheet, View, Text, Alert } from "react-native";
import { auth, db } from "../firebase/config";
import { Link, router } from "expo-router";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const handlerRegister = (email: string, password: string) => {
    if (password !== passwordConfirm) {
      Alert.alert("Las contraseñas no coinciden");
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        //Alerta de exito
        const user = userCredential.user;
        await setDoc(doc(db, "usuarios", user.uid), {
          uid: user.uid,
          email,
          admin: false,
        });
        await addDoc(collection(db, "usuarios", user.uid, "carrito"), {
          productoId: "",
          cantidad: 0,
        });
        router.replace("/login");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
      });
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sistema Tienda-Web</Text>
      <Form
        title="Register"
        onSubmit={() => handlerRegister(email, password)}
        buttonText="Register"
      >
        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          label="Email"
        />
        <Input
          placeholder="Clave"
          value={password}
          password={true}
          onChangeText={setPassword}
          label="Clave"
        />
        <Input
          placeholder="Confirmar clave"
          value={passwordConfirm}
          password={true}
          onChangeText={setPasswordConfirm}
          label="Confirmar clave"
        />
        <Link href="/login">¿Ya tienes una cuenta? Inicia sesión</Link>
      </Form>
    </View>
  );
};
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
  }
});

export default Register;
