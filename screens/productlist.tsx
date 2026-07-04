import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from "react";
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProductList({ navigation }: any) {
  const [products, setProducts] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  async function getProducts() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  async function onRefresh() {
    setRefreshing(true);
    await getProducts();
    setRefreshing(false);
  }

  function renderItem({ item }: any) {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.6}
        onPress={() => navigation.navigate("ProductDetail", { product: item })}
      >
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
        <View style={styles.cardInfo}>
          <Text numberOfLines={2} style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>SHOP</Text>
          <Text style={styles.title}>All Products</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Favorites")}>
          <Text style={styles.favLink}>Favorites</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="small" color="#111" />
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          refreshing={refreshing}
          onRefresh={onRefresh}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingTop:45,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 2,
    color: "#999",
    fontWeight: "600",
    marginBottom: 4,
  },
  title: { fontSize: 26, fontWeight: "700", color: "#111" },
  favLink: {
    fontSize: 13,
    color: "#111",
    fontWeight: "600",
    textDecorationLine: "underline",
  },

  listContent: { paddingHorizontal: 24, paddingBottom: 24 },

  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  image: { width: 64, height: 64, marginRight: 16 },
  cardInfo: { flex: 1 },
  itemTitle: { fontSize: 14, color: "#222", marginBottom: 6, lineHeight: 19 },
  price: { fontSize: 14, fontWeight: "700", color: "#111" },
})