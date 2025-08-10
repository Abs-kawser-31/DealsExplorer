// DealsContext.tsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type DealItem = {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  discountPercent: number;
  thumbnail: string;
  description?: string;
  images?: string[];
};

const FAVORITES_KEY = 'favorites_list';

const mockData: DealItem[] = [
  {
    "id": "d1",
    "title": "Noise-Canceling Headphones",
    "price": 129.99,
    "originalPrice": 199.99,
    "discountPercent": 35,
    "thumbnail": "https://picsum.photos/seed/d1/300/200",
    "images": [
      "https://picsum.photos/seed/d1a/800/600",
      "https://picsum.photos/seed/d1b/800/600"
    ],
    "description": "Over-ear ANC headphones with 30h battery."
  },
  {
    "id": "d2",
    "title": "Smartwatch Series X",
    "price": 179.0,
    "originalPrice": 249.0,
    "discountPercent": 28,
    "thumbnail": "https://picsum.photos/seed/d2/300/200",
    "images": [
      "https://picsum.photos/seed/d2a/800/600"
    ],
    "description": "Fitness tracking, GPS, and sleep insights."
  },
  {
    "id": "d3",
    "title": "4K Ultra HD TV 55\"",
    "price": 499.99,
    "originalPrice": 699.99,
    "discountPercent": 29,
    "thumbnail": "https://picsum.photos/seed/d3/300/200",
    "images": [
      "https://picsum.photos/seed/d3a/800/600"
    ],
    "description": "55-inch 4K UHD Smart TV with HDR10+."
  },
  {
    "id": "d4",
    "title": "Wireless Earbuds Pro",
    "price": 89.99,
    "originalPrice": 129.99,
    "discountPercent": 31,
    "thumbnail": "https://picsum.photos/seed/d4/300/200",
    "images": [
      "https://picsum.photos/seed/d4a/800/600"
    ],
    "description": "In-ear noise-cancelling wireless earbuds."
  },
  {
    "id": "d5",
    "title": "Bluetooth Speaker Max",
    "price": 59.99,
    "originalPrice": 99.99,
    "discountPercent": 40,
    "thumbnail": "https://picsum.photos/seed/d5/300/200",
    "images": [
      "https://picsum.photos/seed/d5a/800/600"
    ],
    "description": "Portable speaker with deep bass and waterproof design."
  },
  {
    "id": "d6",
    "title": "Gaming Mouse RGB",
    "price": 39.99,
    "originalPrice": 59.99,
    "discountPercent": 33,
    "thumbnail": "https://picsum.photos/seed/d6/300/200",
    "images": [
      "https://picsum.photos/seed/d6a/800/600"
    ],
    "description": "High-precision sensor with customizable buttons and lighting."
  },
  {
    "id": "d7",
    "title": "Mechanical Keyboard X",
    "price": 89.0,
    "originalPrice": 129.0,
    "discountPercent": 31,
    "thumbnail": "https://picsum.photos/seed/d7/300/200",
    "images": [
      "https://picsum.photos/seed/d7a/800/600"
    ],
    "description": "Backlit mechanical keyboard with blue switches."
  },
  {
    "id": "d8",
    "title": "Smart Home Camera",
    "price": 49.99,
    "originalPrice": 79.99,
    "discountPercent": 38,
    "thumbnail": "https://picsum.photos/seed/d8/300/200",
    "images": [
      "https://picsum.photos/seed/d8a/800/600"
    ],
    "description": "Indoor security cam with motion detection and night vision."
  },
  {
    "id": "d9",
    "title": "Fitness Tracker Band",
    "price": 29.99,
    "originalPrice": 49.99,
    "discountPercent": 40,
    "thumbnail": "https://picsum.photos/seed/d9/300/200",
    "images": [
      "https://picsum.photos/seed/d9a/800/600"
    ],
    "description": "Tracks steps, heart rate, and calories burned."
  },
  {
    "id": "d10",
    "title": "Laptop Stand Adjustable",
    "price": 25.99,
    "originalPrice": 39.99,
    "discountPercent": 35,
    "thumbnail": "https://picsum.photos/seed/d10/300/200",
    "images": [
      "https://picsum.photos/seed/d10a/800/600"
    ],
    "description": "Ergonomic aluminum stand for better posture."
  },
  {
    "id": "d11",
    "title": "USB-C Hub 7-in-1",
    "price": 45.0,
    "originalPrice": 69.99,
    "discountPercent": 36,
    "thumbnail": "https://picsum.photos/seed/d11/300/200",
    "images": [
      "https://picsum.photos/seed/d11a/800/600"
    ],
    "description": "All-in-one hub with HDMI, USB 3.0, and SD card reader."
  },
  {
    "id": "d12",
    "title": "Drone with Camera HD",
    "price": 149.99,
    "originalPrice": 219.99,
    "discountPercent": 32,
    "thumbnail": "https://picsum.photos/seed/d12/300/200",
    "images": [
      "https://picsum.photos/seed/d12a/800/600"
    ],
    "description": "Beginner drone with live view and easy controls."
  },
  {
    "id": "d13",
    "title": "Wi-Fi Range Extender",
    "price": 34.99,
    "originalPrice": 54.99,
    "discountPercent": 36,
    "thumbnail": "https://picsum.photos/seed/d13/300/200",
    "images": [
      "https://picsum.photos/seed/d13a/800/600"
    ],
    "description": "Boost your Wi-Fi coverage with dual-band support."
  },
  {
    "id": "d14",
    "title": "Car Phone Mount",
    "price": 15.99,
    "originalPrice": 25.99,
    "discountPercent": 39,
    "thumbnail": "https://picsum.photos/seed/d14/300/200",
    "images": [
      "https://picsum.photos/seed/d14a/800/600"
    ],
    "description": "Dashboard or windshield phone holder with 360° rotation."
  },
  {
    "id": "d15",
    "title": "LED Desk Lamp",
    "price": 32.5,
    "originalPrice": 49.99,
    "discountPercent": 35,
    "thumbnail": "https://picsum.photos/seed/d15/300/200",
    "images": [
      "https://picsum.photos/seed/d15a/800/600"
    ],
    "description": "Dimmable LED lamp with USB charging port."
  },
  {
    "id": "d16",
    "title": "Mini Projector 1080p",
    "price": 99.0,
    "originalPrice": 149.0,
    "discountPercent": 34,
    "thumbnail": "https://picsum.photos/seed/d16/300/200",
    "images": [
      "https://picsum.photos/seed/d16a/800/600"
    ],
    "description": "Home cinema projector compatible with HDMI and USB."
  },
  {
    "id": "d17",
    "title": "Electric Toothbrush",
    "price": 39.99,
    "originalPrice": 59.99,
    "discountPercent": 33,
    "thumbnail": "https://picsum.photos/seed/d17/300/200",
    "images": [
      "https://picsum.photos/seed/d17a/800/600"
    ],
    "description": "Rechargeable toothbrush with smart timer and soft bristles."
  },
  {
    "id": "d18",
    "title": "Air Purifier HEPA",
    "price": 109.99,
    "originalPrice": 159.99,
    "discountPercent": 31,
    "thumbnail": "https://picsum.photos/seed/d18/300/200",
    "images": [
      "https://picsum.photos/seed/d18a/800/600"
    ],
    "description": "Filters 99.97% of dust, pollen, and smoke particles."
  },
  {
    "id": "d19",
    "title": "Portable Monitor 15.6\"",
    "price": 159.99,
    "originalPrice": 229.99,
    "discountPercent": 30,
    "thumbnail": "https://picsum.photos/seed/d19/300/200",
    "images": [
      "https://picsum.photos/seed/d19a/800/600"
    ],
    "description": "Full HD USB-C portable screen for work or gaming."
  },
  {
    "id": "d20",
    "title": "Smart LED Light Bulb",
    "price": 12.99,
    "originalPrice": 19.99,
    "discountPercent": 35,
    "thumbnail": "https://picsum.photos/seed/d20/300/200",
    "images": [
      "https://picsum.photos/seed/d20a/800/600"
    ],
    "description": "Voice controlled color-changing LED bulb."
  },
  {
    "id": "d20",
    "title": "Smart LED Light Bulb",
    "price": 12.99,
    "originalPrice": 19.99,
    "discountPercent": 35,
    "thumbnail": "https://picsum.photos/seed/d20/300/200",
    "images": [
      "https://picsum.photos/seed/d20a/800/600"
    ],
    "description": "Voice controlled color-changing LED bulb."
  },
  {
    "id": "d20",
    "title": "Smart LED Light Bulb",
    "price": 12.99,
    "originalPrice": 19.99,
    "discountPercent": 35,
    "thumbnail": "https://picsum.photos/seed/d20/300/200",
    "images": [
      "https://picsum.photos/seed/d20a/800/600"
    ],
    "description": "Voice controlled color-changing LED bulb."
  }
];

type DealsContextType = {
  deals: DealItem[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
};

const DealsContext = createContext<DealsContextType>({
  deals: [],
  favorites: [],
  toggleFavorite: () => {},
});

export const DealsProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
        if (jsonValue != null) {
          setFavorites(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.log('Load favorites error:', e);
      }
    };
    loadFavorites();
  }, []);

  useEffect(() => {
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      } catch (e) {
        console.log('Save favorites error:', e);
      }
    };
    saveFavorites();
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <DealsContext.Provider value={{ deals: mockData, favorites, toggleFavorite }}>
      {children}
    </DealsContext.Provider>
  );
};

export const useDeals = () => useContext(DealsContext);
