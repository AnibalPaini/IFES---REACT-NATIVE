import { ICart } from "@/types/ICart";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "../../firebase/config";

const Cart = () => {
  const [cartItems, setCartItems] = useState<ICart[]>([]);
  const [total, setTotal] = useState<number>(0);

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
        })) as ICart[];
        setCartItems(cartList);

        let sumaTotal = 0;
        for (const item of cartList) {
          sumaTotal += (item.cantidad || 0) * (item.precio || 0);
        }
        setTotal(sumaTotal);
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
        if (!item.id) return Alert.alert("Error", "Producto no encontrado");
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
        if (!item.id) return Alert.alert("Error", "Producto no encontrado");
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
        {cartItems.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tu carrito está vacío.</Text>
          </View>
        )}
      </ScrollView>

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleFinalizarCompra}
          >
            <Text style={styles.checkoutButtonText}>Finalizar Compra</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleVaciarCarrito}
          >
            <Text style={styles.clearButtonText}>Vaciar Carrito</Text>
          </TouchableOpacity>
        </View>
      )}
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
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: "#6b7280",
  },
  footer: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  totalLabel: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1f2937",
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#6366f1",
  },
  checkoutButton: {
    backgroundColor: "#16a34a",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#16a34a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  clearButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#ef4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});

export default Cart;
