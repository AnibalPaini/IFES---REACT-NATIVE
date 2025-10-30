import Form from "@/components/Form";
import Input from "@/components/Input";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

const Contacto = () => {
  const [nombre, setNombre] = useState<string>();
  const [email, setEmail] = useState<string>();
  return (
    <View style={styles.container}>
      <Form title="Contacto">
        <Input label="Nombre" placeholder="Juan Perez..." value={nombre} onChange={setNombre} />
        <Input label="Email" placeholder="juanperez@example.com" value={email} onChange={setEmail} />
      </Form>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    backgroundColor: "#fff",
    alignItems: "center",
    width: "100%",
  },
});

export default Contacto;
