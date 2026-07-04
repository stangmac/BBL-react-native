import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from "react";
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFavorites } from "../FavoritesContext";

export default function ProductDetail({ route }: any) {

  const { product } = route.params;

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const fav = isFavorite(product.id);

  function handlePress() {
    if (fav) {
      removeFavorite(product.id);
    } else {
      addFavorite(product);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={{ padding: 15 }}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text>{product.description}</Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: fav ? "red" : "green" }]}
          onPress={handlePress}
        >
          <Text style={styles.buttonText}>
            {fav ? "Remove from Favorites" : "Add to Favorites"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  image: { width: "100%", height: 250 },
  title: { fontSize: 18, fontWeight: "bold" },
  price: { color: "green", marginVertical: 8 },
  button: { marginTop: 20, padding: 14, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
})