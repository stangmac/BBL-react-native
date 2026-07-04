import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from "react";
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFavorites } from "../FavoritesContext";

export default function ProductFav({ navigation }: any) {
  const { favorites, removeFavorite } = useFavorites();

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
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          onPress={() => removeFavorite(item.id)}
        >
          <Text style={styles.remove}>Remove</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>SAVED</Text>
        <Text style={styles.title}>My Favorites</Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>No favorites yet</Text>
          <Text style={styles.emptySub}>Items you like will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: { paddingHorizontal: 24 },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 2,
    color: "#999",
    fontWeight: "600",
    marginBottom: 4,
  },
  title: { fontSize: 26, fontWeight: "700", color: "#111", paddingBottom: 10 },

  listContent: { paddingHorizontal: 24, paddingBottom: 20 },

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
  remove: { fontSize: 12, color: "#999", fontWeight: "600" },

  emptyWrap: { flex: 1, justifyContent: "center", alignItems: "center", paddingBottom: 80 },
  emptyText: { fontSize: 16, fontWeight: "700", color: "#111", marginBottom: 6 },
  emptySub: { fontSize: 13, color: "#999" },
})