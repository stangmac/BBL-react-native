import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from "react";
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProductList({ navigation }: any) {
  const [products, setProducts] = useState<any[]>([]); 
  const [refreshing, setRefreshing] = useState(false);

  // ฟังก์ชันไปขอข้อมูลสินค้าจาก API
  async function getProducts() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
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
        onPress={() => navigation.navigate("ProductDetail", { product: item })}
      >
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Text numberOfLines={2}>{item.title}</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.title}>List Product</Text>

      <TouchableOpacity onPress={() => navigation.navigate("Favorites")}>
        <Text style={{ textAlign: "right", margin: 10, color: "blue" }}>
          ดู Favorites
        </Text>
      </TouchableOpacity>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "bold", margin: 10 },
  card: { flexDirection: "row", padding: 10, borderBottomWidth: 1, borderColor: "#eee" },
  image: { width: 60, height: 60, marginRight: 10 },
  price: { color: "green" },
})