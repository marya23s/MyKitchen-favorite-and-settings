import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

export default function FavoriteScreen({ navigation }) {
  const STORAGE_KEY = 'user_favorites'; 
  const isFocused = useIsFocused();
  const [items, setItems] = useState([]);

  // تحميل البيانات عند فتح الصفحة أو العودة إليها
  useEffect(() => {
    if (isFocused) {
      loadStoredData();
    }
  }, [isFocused]);

  const loadStoredData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      // نجلب فقط ما هو مخزن في ذاكرة الجهاز (الذي أضفته أنت من الـ API)
      const savedItems = jsonValue != null ? JSON.parse(jsonValue) : [];
      setItems(savedItems);
    } catch (e) {
      console.error("Failed to load data", e);
    }
  };

  const toggleFavorite = async (id) => {
    try {
      // حذف العنصر من القائمة الحالية
      const updatedItems = items.filter(item => item.id !== id);
      setItems(updatedItems);

      // تحديث ذاكرة الجهاز وحذف العنصر منها نهائياً
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedItems));
    } catch (e) {
      console.error("Failed to update storage", e);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.cardSub}>
          {item.usedIngredientCount ? `Matches ${item.usedIngredientCount} items` : 'Recipe Detail'}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.heartButton}
        onPress={() => toggleFavorite(item.id)}
      >
        <Ionicons
          name="heart"
          size={24}
          color="#FF6F61"
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#FF6F61" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Favorites</Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={80} color="#ccc" />
          <Text style={styles.emptyText}>No favorites yet!</Text>
          <Text style={styles.emptySubText}>Add recipes you like to see them here.</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF9F6', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, marginTop: 10 },
  backButton: { padding: 8, backgroundColor: '#fff', borderRadius: 20, elevation: 2 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#FF6F61', flex: 1, textAlign: 'center', marginRight: 40 },
  listContent: { padding: 16, paddingBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 12, marginBottom: 16, flexDirection: 'row', alignItems: 'center', elevation: 4 },
  cardImage: { width: 80, height: 80, borderRadius: 15 },
  cardContent: { flex: 1, marginLeft: 15 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  cardSub: { fontSize: 13, color: '#888', marginTop: 4 },
  heartButton: { padding: 10 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#888', marginTop: 10 },
  emptySubText: { fontSize: 14, color: '#aaa', marginTop: 5 },
});