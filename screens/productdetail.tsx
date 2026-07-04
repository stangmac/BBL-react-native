import { Image, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React from "react";
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFavorites } from "../FavoritesContext";

export default function ProductDetail({ route, navigation }: any) {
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
    <SafeAreaView style={styles.container}>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        </View>

        <View style={styles.content}>
          <Text style={styles.category}>{product.category?.toUpperCase()}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price}</Text>

          <View style={styles.divider} />

          <Text style={styles.descLabel}>Description</Text>
          <Text style={styles.desc}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.button, fav && styles.buttonActive]}
          onPress={handlePress}
        >
          <Text style={[styles.buttonText, fav && styles.buttonTextActive]}>
            {fav ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  topBar: { paddingHorizontal: 24, paddingVertical: 12 },
  backText: { fontSize: 14, color: "#111", fontWeight: "600" },

  imageWrap: {
    width: "100%",
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  image: { width: "70%", height: "70%" },

  content: { paddingHorizontal: 24, paddingTop: 24, paddingBottom: 40 },
  category: {
    fontSize: 11,
    letterSpacing: 1.5,
    color: "#999",
    fontWeight: "600",
    marginBottom: 8,
  },
  title: { fontSize: 20, fontWeight: "700", color: "#111", lineHeight: 27, marginBottom: 10 },
  price: { fontSize: 22, fontWeight: "700", color: "#111" },

  divider: { height: 1, backgroundColor: "#f0f0f0", marginVertical: 24 },

  descLabel: { fontSize: 13, fontWeight: "700", color: "#111", marginBottom: 8 },
  desc: { fontSize: 14, color: "#666", lineHeight: 22 },

  bottomBar: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  button: {
    backgroundColor: "#111",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonActive: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#111",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  buttonTextActive: { color: "#111" },
})