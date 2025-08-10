
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

import { useDeals, DealItem } from '../../Context/DealsContext';

type Props = {
  route: {
    params: {
      deal: DealItem;
    };
  };
};

const screenWidth = Dimensions.get('window').width;

const DealDetailsScreen: React.FC<Props> = ({ route }) => {
  const { deal } = route.params;
  const { favorites, toggleFavorite } = useDeals();

  const [activeIndex, setActiveIndex] = useState(0);
  const [loadingImages, setLoadingImages] = useState<Record<number, boolean>>({});

  const isFavorite = favorites.includes(deal.id);

  const handleFavorite = () => {
    toggleFavorite(deal.id);
    Alert.alert(
      'Favorites',
      isFavorite ? 'Removed from favorites' : 'Saved to favorites successfully!'
    );
  };

  const onLoadStart = (index: number) => {
    setLoadingImages((prev) => ({ ...prev, [index]: true }));
  };

  const onLoadEnd = (index: number) => {
    setLoadingImages((prev) => ({ ...prev, [index]: false }));
  };

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    setActiveIndex(index);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          style={styles.imageContainer}
        >
          {(deal.images ?? []).map((img, index) => (
            <View key={index} style={[styles.imageContainer, { position: 'relative' }]}>
              <Image
                source={{ uri: img }}
                style={styles.image}
                resizeMode="cover"
                onLoadStart={() => onLoadStart(index)}
                onLoadEnd={() => onLoadEnd(index)}
              />
              {loadingImages[index] && (
                <View style={styles.loadingOverlay}>
                  <ActivityIndicator size="large" color="#2a9d8f" />
                </View>
              )}
            </View>
          ))}
        </ScrollView>

        <View style={styles.dotsContainer}>
          {(deal.images ?? []).map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === activeIndex ? styles.activeDot : null]}
            />
          ))}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.title}>{deal.title}</Text>
          <Text style={styles.price}>${deal.price.toFixed(2)}</Text>
          {deal.discountPercent > 0 && (
            <Text style={styles.discount}>{deal.discountPercent}% OFF</Text>
          )}
          {deal.description && <Text style={styles.description}>{deal.description}</Text>}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, isFavorite && { backgroundColor: '#888' }]}
        onPress={handleFavorite}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? 'Remove from Favorites' : 'Save to Favorites'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};


export default DealDetailsScreen;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    marginBottom: 20,
  },
  imageContainer: {
    width: screenWidth - 32,
    height: 250,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#2a9d8f',
  },
  infoContainer: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    color: '#222',
  },
  price: {
    fontSize: 20,
    color: '#2a9d8f',
    fontWeight: 'bold',
  },
  discount: {
    fontSize: 14,
    color: '#e76f51',
    marginBottom: 8,
    marginTop: 4,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginTop: 8,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#2a9d8f',
    paddingVertical: 14,
    marginHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    fontFamily: "Verdana"
  },
  loadingOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(255,255,255,0.7)',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1,
},
});





