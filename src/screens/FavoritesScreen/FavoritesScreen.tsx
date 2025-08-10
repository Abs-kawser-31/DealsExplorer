import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, Dimensions } from 'react-native';
import { useDeals, DealItem } from '../../Context/DealsContext';

const screenWidth = Dimensions.get('window').width;
const cardWidth = screenWidth * 0.45;  

const FavoritesScreen: React.FC = () => {
  const { deals, favorites } = useDeals();

  const favoriteDeals = deals.filter(deal => favorites.includes(deal.id));

  if (favoriteDeals.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No favorites added yet.</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: DealItem }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        {item.discountPercent > 0 && (
          <Text style={styles.discount}>{item.discountPercent}% OFF</Text>
        )}
      </View>
    </View>
  );

  return (
    <FlatList<DealItem>
      data={favoriteDeals}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      numColumns={2}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 20,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: cardWidth * 0.7,
    resizeMode: 'cover',
  },
  info: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2a9d8f',
    marginTop: 6,
  },
  discount: {
    marginTop: 4,
    fontSize: 13,
    color: '#e76f51',
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    fontWeight: '500',
  },
});

export default FavoritesScreen;
