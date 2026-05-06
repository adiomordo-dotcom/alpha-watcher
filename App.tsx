/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, } from 'react-native-safe-area-context';
import { useMarketTickers } from './src/hooks';
import { DEFAULT_SYMBOLS } from './src/constants';
import { TickerList, TickerDetailsModal } from './src/components';

function App() {
  useMarketTickers(DEFAULT_SYMBOLS);

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <TickerList />
        <TickerDetailsModal />
      </View>
    </SafeAreaProvider>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
});

export default App;
