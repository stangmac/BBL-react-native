import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from "react";
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFavorites } from "../FavoritesContext";

export default function ProductFav() {
  const { favorites, removeFavorite } = useFavorites();

  function renderItem({ item }: any) {
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Text numberOfLines={2}>{item.title}</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
        <TouchableOpacity onPress={() => removeFavorite(item.id)}>
          <Text style={{ color: "red" }}>ลบ</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.title}>My Favorites</Text>

      {favorites.length === 0 && (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          ยังไม่มีรายการโปรด
        </Text>
      )}

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "bold", margin: 10 },
  card: { flexDirection: "row", padding: 10, borderBottomWidth: 1, borderColor: "#eee", alignItems: "center" },
  image: { width: 60, height: 60, marginRight: 10 },
  price: { color: "green" },
})