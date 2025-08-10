import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from '../bottomNavigator/bottomNavigator';
import DealDetailsScreen from '../../screens/DealDetailsScreen/DealDetailsScreen';

const Stack = createStackNavigator();

const stackNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DealDetails"
        component={DealDetailsScreen}
        options={{ title: 'Deal Details' }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default stackNavigator;

