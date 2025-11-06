import { ICart } from "@/types/ICart";
import { collection, deleteDoc, getDocs, getDoc, doc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, Text, View } from "react-native";
import { auth, db } from "../../firebase/config";

const Cart = () => {
  const [cartItems, setCartItems] = useState<ICart[]>([]);

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const userId = auth.currentUser?.uid;
        if (!userId) throw new Error("Usuario no autenticado");
        const cartCollection = collection(db, "usuarios", userId, "carrito");
        const cartSnapshot = await getDocs(cartCollection);
        const cartList = cartSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCartItems(cartList);
      } catch (error) {
        console.error("Error al obtener los productos del carrito:", error);
      }
    };
    fetchCartItems();
  }, [cartItems]);

  const handleVaciarCarrito = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error("Usuario no autenticado");

      const carritoRef = collection(db, "usuarios", userId, "carrito");
      const snapshot = await getDocs(carritoRef);

      const deletePromises = snapshot.docs.map((doc) => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
      setCartItems([]);
    } catch (error) {
      console.error("Error al vaciar el carrito:", error);
    }
  };

  const handleFinalizarCompra = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error("Usuario no autenticado");

      if (cartItems.length === 0) {
        Alert.alert("Tu carrito está vacío");
        return;
      }
      

      for (const item of cartItems) {
        if(!item.id) return Alert.alert("Error", "Producto no encontrado");
        const productoRef = doc(db, "productos", item.id);
        const productoSnap = await getDoc(productoRef);

        if (productoSnap.exists()) {
          const productoData = productoSnap.data();
          const nuevoStock = (productoData.stock || 0) - (item.cantidad || 0);

          await updateDoc(productoRef, {
            stock: nuevoStock,
          });
        }
      }

      // Vaciar carrito después de la compra
      for (const item of cartItems) {
        if(!item.id) return Alert.alert("Error", "Producto no encontrado");
        const itemRef = doc(db, "usuarios", userId, "carrito", item.id);
        await deleteDoc(itemRef);
      }

      setCartItems([]); 
      Alert.alert("Compra finalizada con éxito");
    } catch (error) {
      console.error("Error al finalizar la compra:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mi Carrito</Text>
        <Text style={styles.headerSubtitle}>{cartItems.length} productos</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {cartItems?.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <View style={styles.itemLeft}>
              <Text style={styles.itemName}>{item.nombre}</Text>
              <View style={styles.itemDetails}>
                <Text style={styles.itemQuantity}>
                  Cantidad: {item.cantidad}
                </Text>
                <Text style={styles.itemPrice}>${item.precio?.toFixed(2)}</Text>
              </View>
            </View>
            <View style={styles.itemRight}>
              <Text style={styles.itemTotal}>
                ${((item.precio || 0) * (item.cantidad || 0)).toFixed(2)}
              </Text>
            </View>
          </View>
        ))}
        {cartItems.length === 0 ? (
          <Text
            style={{ textAlign: "center", marginTop: 20, color: "#6b7280" }}
          >
            Tu carrito está vacío.
          </Text>
        ) : (
          <View>
            <Button onPress={handleFinalizarCompra} title="Finalizar compra" />
            <Button onPress={handleVaciarCarrito} title="Vaciar carrito" />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#6366f1",
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#fff",
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  cartItem: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  itemLeft: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 10,
  },
  itemDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  itemQuantity: {
    fontSize: 14,
    color: "#6b7280",
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6366f1",
  },
  itemRight: {
    alignItems: "flex-end",
    marginLeft: 15,
  },
  itemTotal: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
});

export default Cart;
