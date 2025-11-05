import { IProductos } from "@/types/IProductos";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const Producto = (props: IProductos) => {
  const { nombre, descripcion, precio, stock, categoria, image } = props;
  return (
    <View style={styles.card}>
      {image ? (
        <Image source={{ uri: image }} style={styles.productImage} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>Sin imagen</Text>
        </View>
      )}
      <View style={styles.cardContent}>
        <View style={styles.header}>
          <Text style={styles.productTitle}>{nombre}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{categoria}</Text>
          </View>
        </View>
        <Text style={styles.productDescription}>{descripcion}</Text>
        <View style={styles.footer}>
          <Text style={styles.productPrice}>${precio.toLocaleString()}</Text>
          <View style={styles.stockBadge}>
            <Text style={styles.stockText}>Stock: {stock}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Producto;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  productImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
    resizeMode: "cover",
  },
  placeholderImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  placeholderText: {
    fontSize: 14,
    color: "#94A3B8",
    fontWeight: "500",
  },
  cardContent: {
    gap: 12,
  },
  header: {
    flexDirection: "column",
    gap: 8,
  },
  productTitle: {
    fontWeight: "700",
    fontSize: 22,
    color: "#0F172A",
    letterSpacing: 0.3,
  },
  categoryBadge: {
    backgroundColor: "#EEF2FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  categoryText: {
    fontSize: 12,
    color: "#4F46E5",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  productDescription: {
    fontSize: 15,
    color: "#64748B",
    lineHeight: 22,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  productPrice: {
    fontSize: 24,
    fontWeight: "800",
    color: "#16A34A",
    letterSpacing: 0.5,
  },
  stockBadge: {
    backgroundColor: "#FEF3C7",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  stockText: {
    fontSize: 13,
    color: "#92400E",
    fontWeight: "600",
  },
});
