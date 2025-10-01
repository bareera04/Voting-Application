import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function SafeAreaView({ children, style }) {
  return <View style={[styles.container, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 0, // Zarurat ho to StatusBar.currentHeight add kar lena
  },
});
