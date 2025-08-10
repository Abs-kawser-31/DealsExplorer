import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Skeleton } from '@rneui/themed';
import { useDeals, DealItem } from '../../Context/DealsContext';


const numColumns = 3;
const screenWidth = Dimensions.get('window').width;
const cardSpacing = 12;
const cardWidth = (screenWidth - cardSpacing * (numColumns + 1)) / numColumns;

const DealsListScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { deals, favorites, toggleFavorite } = useDeals();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState<DealItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageLoadedMap, setImageLoadedMap] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      const query = searchQuery.toLowerCase();
      setFilteredData(
        deals.filter(item => item.title.toLowerCase().includes(query))
      );
      setLoading(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, [searchQuery, deals]);

  const handleImageLoad = (id: string) => {
    setImageLoadedMap(prev => ({ ...prev, [id]: true }));
  };

  const renderItem = ({ item }: { item: DealItem }) => {
    const isFavorite = favorites.includes(item.id);
    const isImageLoaded = imageLoadedMap[item.id];

    return (
      <View style={styles.card}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={{ flex: 1 }}
          onPress={() => navigation.navigate('DealDetails', { deal: item })}
        >
          <View style={styles.imageContainer}>
            {!isImageLoaded && (
              <Skeleton
                height={90}
                style={styles.skeletonStyle}
              />
            )}

            <Image
              source={{ uri: item.thumbnail }}
              style={styles.image}
              onLoad={() => handleImageLoad(item.id)}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          <Text style={styles.discount}>{item.discountPercent}% off</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoriteIcon}
          onPress={() => toggleFavorite(item.id)}
          activeOpacity={0.7}
        >
          <Icon
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#e63946' : '#555'}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search deals..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        autoCorrect={false}
        autoCapitalize="none"
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2a9d8f" />
          <Text style={{ marginTop: 8, color: '#2a9d8f', fontWeight: '700', fontFamily: 'Verdana' }}>
            Loading deals...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={numColumns}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No data found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  listContent: {
    padding: cardSpacing,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: cardSpacing,
  },
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
    paddingBottom: 8,
    position: 'relative',
  },
  imageContainer: {
    width: '100%',
    height: 90,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    overflow: 'hidden',
  },
  skeletonStyle: {
    width: '100%',
    height: 90,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  image: {
    width: '100%',
    height: 90,
  },
  favoriteIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ffffffcc',
    borderRadius: 15,
    padding: 4,
    zIndex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
    marginHorizontal: 8,
  },
  price: {
    fontSize: 12,
    color: '#2a9d8f',
    fontWeight: 'bold',
    marginHorizontal: 8,
    marginTop: 2,
  },
  discount: {
    fontSize: 11,
    color: '#e76f51',
    marginHorizontal: 8,
  },
  searchInput: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DealsListScreen;

