import { auth, db } from "@/firebase/config";
import { IProductos } from "@/types/IProductos";
import { Ionicons } from "@expo/vector-icons";
import {
  deleteDoc,
  doc,
  getDoc,
  increment,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type ProductDetailProps = {
  producto: IProductos;
  onClose?: () => void;
  isAdmin?: boolean;
  onProductDeleted?: () => void;
};

const ProductDetail: React.FC<ProductDetailProps> = ({
  producto,
  onClose,
  isAdmin = false,
  onProductDeleted,
}) => {
  const [cantidad, setCantidad] = useState<number>(1);
  const { nombre, descripcion, precio, stock, categoria, image, id } = producto;

  const incrementar = () => {
    if (cantidad < stock) {
      setCantidad(cantidad + 1);
    } else {
      Alert.alert(
        "Stock insuficiente",
        `Solo hay ${stock} unidades disponibles`
      );
    }
  };

  const decrementar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  const agregarAlCarrito = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error("Usuario no autenticado");
      if (!id) throw new Error("Producto sin id");

      const productoRef = doc(db, "usuarios", userId, "carrito", id);
      const docSnap = await getDoc(productoRef);

      if (docSnap.exists()) {
        // Si ya está en el carrito, aumento la cantidad
        await updateDoc(productoRef, {
          cantidad: increment(cantidad),
        });
      } else {
        // Si no está, lo agrego
        await setDoc(productoRef, {
          precio: producto.precio,
          cantidad: cantidad,
          nombre: producto.nombre,
          image: producto.image,
        });
      }
      if (onClose) {
        onClose();
      }

      console.log("✅ Producto agregado/actualizado en el carrito");
    } catch (error) {
      console.error("❌ Error al agregar al carrito:", error);
    }
  };

  const eliminarProducto = async () => {
    Alert.alert(
      "Eliminar producto",
      "¿Estás seguro de que deseas eliminar este producto?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              if (!id) throw new Error("Producto sin id");

              const productoRef = doc(db, "productos", id);
              await deleteDoc(productoRef);

              Alert.alert("Éxito", "Producto eliminado correctamente");

              // Notificar al componente padre que se eliminó el producto
              if (onProductDeleted) {
                onProductDeleted();
              }

              if (onClose) {
                onClose();
              }
            } catch (error) {
              console.error("❌ Error al eliminar producto:", error);
              Alert.alert("Error", "No se pudo eliminar el producto");
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Botón eliminar - Solo visible para admins */}
        {isAdmin && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={eliminarProducto}
          >
            <Ionicons name="trash-outline" size={24} color="#EF4444" />
          </TouchableOpacity>
        )}

        {/* Imagen del producto */}
        {image ? (
          <Image source={{ uri: image }} style={styles.productImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>Sin imagen</Text>
          </View>
        )}

        {/* Información del producto */}
        <View style={styles.infoSection}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{categoria}</Text>
          </View>

          <Text style={styles.productTitle}>{nombre}</Text>
          <Text style={styles.productDescription}>{descripcion}</Text>

          <View style={styles.priceSection}>
            <Text style={styles.productPrice}>${precio.toLocaleString()}</Text>
            <View style={styles.stockBadge}>
              <Text style={styles.stockText}>Stock: {stock}</Text>
            </View>
          </View>
        </View>

        {/* Selector de cantidad */}
        <View style={styles.quantitySection}>
          <Text style={styles.quantityLabel}>Cantidad</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={[
                styles.quantityButton,
                cantidad === 1 && styles.buttonDisabled,
              ]}
              onPress={decrementar}
              disabled={cantidad === 1}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantityValue}>{cantidad}</Text>

            <TouchableOpacity
              style={[
                styles.quantityButton,
                cantidad >= stock && styles.buttonDisabled,
              ]}
              onPress={incrementar}
              disabled={cantidad >= stock}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Total */}
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>
            ${(precio * cantidad).toLocaleString()}
          </Text>
        </View>

        {/* Botón agregar al carrito */}
        <TouchableOpacity
          style={[styles.addButton, stock === 0 && styles.buttonDisabled]}
          onPress={agregarAlCarrito}
          disabled={stock === 0}
        >
          <Text style={styles.addButtonText}>
            {stock === 0 ? "Sin stock" : "Agregar al carrito"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  content: {
    paddingBottom: 40,
    position: "relative",
  },
  deleteButton: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  productImage: {
    width: "100%",
    height: 350,
    resizeMode: "cover",
  },
  placeholderImage: {
    width: "100%",
    height: 350,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    fontSize: 18,
    color: "#94A3B8",
    fontWeight: "500",
  },
  infoSection: {
    padding: 20,
    backgroundColor: "#FFFFFF",
  },
  categoryBadge: {
    backgroundColor: "#EEF2FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    color: "#4F46E5",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  productTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  productDescription: {
    fontSize: 16,
    color: "#64748B",
    lineHeight: 24,
    marginBottom: 20,
  },
  priceSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  productPrice: {
    fontSize: 32,
    fontWeight: "800",
    color: "#16A34A",
    letterSpacing: 0.5,
  },
  stockBadge: {
    backgroundColor: "#FEF3C7",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  stockText: {
    fontSize: 14,
    color: "#92400E",
    fontWeight: "600",
  },
  quantitySection: {
    padding: 20,
    backgroundColor: "#FFFFFF",
    marginTop: 8,
  },
  quantityLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 12,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  quantityButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  quantityButtonText: {
    fontSize: 28,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  quantityValue: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0F172A",
    minWidth: 60,
    textAlign: "center",
  },
  buttonDisabled: {
    backgroundColor: "#CBD5E1",
    opacity: 0.5,
  },
  totalSection: {
    padding: 20,
    backgroundColor: "#FFFFFF",
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "700",
    color: "#64748B",
  },
  totalPrice: {
    fontSize: 36,
    fontWeight: "800",
    color: "#0F172A",
  },
  addButton: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#16A34A",
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});

export default ProductDetail;
