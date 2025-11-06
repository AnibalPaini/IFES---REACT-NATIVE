import ProductDetail from "@/components/ProductDetail";
import Producto from "@/components/Producto";
import { auth, db } from "@/firebase/config";
import { IProductos } from "@/types/IProductos";
import { router, useFocusEffect } from "expo-router";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import React, { useCallback, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Productos = () => {
  const [productos, setProductos] = useState<IProductos[]>([]);
  const [selectedProducto, setSelectedProducto] = useState<IProductos | null>(
    null
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const user = auth.currentUser;

  const fetchProductos = useCallback(async () => {
    try {
      const productosCollection = collection(db, "productos");
      const productosSnapshot = await getDocs(productosCollection);

      const productosList = productosSnapshot.docs.map((doc) => ({
        id: doc.id, //Guarda el ID del documento
        ...doc.data(),
      })) as IProductos[];
      setProductos(productosList);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  }, [user]);

  const fetchUserRole = useCallback(async () => {
    if (!user) return;

    try {
      const userRef = doc(db, "usuarios", user.uid);

      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        setIsAdmin(userData.admin === true);
      } else {
        console.log("El documento del usuario no existe en Firestore.");
      }
    } catch (error) {
      console.error("Error al verificar rol del usuario:", error);
    }
  }, [user]);

  // Se ejecuta cada vez que la pantalla se enfoca
  useFocusEffect(
    useCallback(() => {
      fetchProductos();
      fetchUserRole();
    }, [fetchProductos, fetchUserRole])
  );

  //Muestra detalle del producto
  const handleProductoPress = (producto: IProductos) => {
    setSelectedProducto(producto);
    setModalVisible(true);
  };

  //cierra modal
  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedProducto(null);
  };

  //Recarga la pag cuando se elimina un producto
  const handleProductDeleted = () => {
    fetchProductos();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Productos</Text>
        <Text style={styles.subtitle}>Descubre nuestra colección</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {productos.length > 0 ? (
          productos.map((producto, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.7}
              onPress={() => handleProductoPress(producto)}
            >
              <Producto {...producto} />
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>No hay productos disponibles</Text>
        )}
      </ScrollView>
      {isAdmin && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.replace("/postProduct")}
        >
          <Text style={styles.addButtonText}>+ Agregar Producto</Text>
        </TouchableOpacity>
      )}

      {/* Modal de detalle del producto */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={handleCloseModal}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          {selectedProducto && (
            <ProductDetail
              producto={selectedProducto}
              onClose={handleCloseModal}
              isAdmin={isAdmin}
              onProductDeleted={handleProductDeleted}
            />
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0F172A",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 4,
  },
  scrollContent: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  emptyText: {
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 16,
    marginTop: 40,
    fontStyle: "italic",
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  modalHeader: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: {
    fontSize: 24,
    color: "#64748B",
    fontWeight: "600",
  },
});

export default Productos;
