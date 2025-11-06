import Form from "@/components/Form";
import Input from "@/components/Input";
import { IProductos } from "@/types/IProductos";
import { Link } from "expo-router";
import { addDoc, collection, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { db } from "../firebase/config";

const PostProduct: React.FC = () => {
  const [product, setProduct] = useState<IProductos>({
    id: "",
    nombre: "",
    precio: 0,
    descripcion: "",
    activo: true,
    image: "",
    categoria: "",
    stock: 0,
  });

  const handleChange = (name: keyof IProductos, value: any) => {
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      const docRef = await addDoc(collection(db, "productos"), product);
      await setDoc(docRef, { ...product, id: docRef.id }, { merge: true });

      // Limpiar formulario
      setProduct({
        id: "",
        nombre: "",
        precio: 0,
        descripcion: "",
        activo: true,
        image: "",
        categoria: "",
        stock: 0,
      });

      // Mostrar alerta de éxito
      Alert.alert("¡Éxito!", "Producto agregado correctamente", [
        { text: "OK" },
      ]);

      console.log("Producto agregado con ID:", docRef.id);
    } catch (e) {
      console.error("Error al agregar producto:", e);
      Alert.alert(
        "Error",
        "No se pudo agregar el producto. Intenta nuevamente.",
        [{ text: "OK" }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <Link href="/">Volver</Link>
      <Form
        onSubmit={handleSubmit}
        buttonText="Agregar Producto"
        title="Agregar Producto"
      >
        <Input
          onChangeText={(text) => handleChange("nombre", text)}
          value={product.nombre}
          placeholder="Nombre"
          label="Nombre"
        />
        <Input
          onChangeText={(text) => handleChange("precio", Number(text))}
          value={product.precio.toString()}
          placeholder="Precio"
          label="Precio"
        />
        <Input
          onChangeText={(text) => handleChange("descripcion", text)}
          value={product.descripcion}
          placeholder="Descripción"
          label="Descripción"
        />
        <Input
          onChangeText={(text) => handleChange("image", text)}
          value={product.image}
          placeholder="Imagen"
          label="Imagen"
        />
        <Input
          onChangeText={(text) => handleChange("categoria", text)}
          value={product.categoria}
          placeholder="Categoría"
          label="Categoría"
        />
        <Input
          onChangeText={(text) => handleChange("stock", Number(text))}
          value={product.stock.toString()}
          placeholder="Stock"
          label="Stock"
        />
      </Form>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#fff",
    flex: 1,
    padding: 5,
  },
  title: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginBottom: 12,
    width: "100%",
  },
});

export default PostProduct;
