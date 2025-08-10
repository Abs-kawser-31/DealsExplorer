import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DealsListScreen from '../../screens/DealsListScreen/DealsListScreen';
import FavoritesScreen from '../../screens/FavoritesScreen/FavoritesScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        let iconName
        if (route.name === 'Deals') {
          iconName = 'list';
        } else if (route.name === 'Favorites') {
          iconName = 'favorite';
        } else {
          iconName = 'help';
        }
        return <Icon name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: 'blue',
      tabBarInactiveTintColor: 'gray',
      tabBarStyle: { backgroundColor: 'white', height: 60 },
    })}
  >
    <Tab.Screen
      name="Deals"
      component={DealsListScreen}
      options={{ title: 'Deals List', headerShown: false }}
    />
    <Tab.Screen
      name="Favorites"
      component={FavoritesScreen}
      options={{ title: 'Favorites', headerShown: false }}
    />
  </Tab.Navigator>
);

export default BottomTabNavigator;








// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { List, Heart } from 'lucide-react-native';
// import DealsListScreen from '../../screens/DealsListScreen/DealsListScreen';
// import FavoritesScreen from '../../screens/FavoritesScreen/FavoritesScreen';

// const Tab = createBottomTabNavigator();

// const BottomTabNavigator = () => (
//   <Tab.Navigator
//     screenOptions={({ route }) => ({
//       tabBarIcon: ({ color, size }) => {
//         if (route.name === 'Deals') {
//           return <List size={30} color="purple" strokeWidth={3} />;
//         } else if (route.name === 'Favorites') {
//           return <Heart size={30} color="purple" strokeWidth={3} />;
//         }
//         return <List size={30} color="purple" strokeWidth={3} />; // ফলব্যাক আইকন
//       },
//       tabBarActiveTintColor: 'blue',
//       tabBarInactiveTintColor: 'gray',
//       tabBarStyle: { backgroundColor: 'white', height: 60 },
//     })}
//   >
//     <Tab.Screen
//       name="Deals"
//       component={DealsListScreen}
//       options={{ title: 'Deals', headerShown: false }}
//     />
//     <Tab.Screen
//       name="Favorites"
//       component={FavoritesScreen}
//       options={{ title: 'Favorites', headerShown: false }}
//     />
//   </Tab.Navigator>
// );

// export default BottomTabNavigator ; 


