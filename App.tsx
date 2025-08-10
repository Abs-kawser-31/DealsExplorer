import React from 'react';
import { StyleSheet } from 'react-native';
import StackNavigator from './src/navigation/stackNavigator/stackNavigator';
import { DealsProvider } from './src/Context/DealsContext';

const App: React.FC = () => {
  return (
    <DealsProvider>
      <StackNavigator />
    </DealsProvider>
  );
};

export default App;

const styles = StyleSheet.create({});

