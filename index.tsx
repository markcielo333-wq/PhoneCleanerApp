import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  const [status, setStatus] = useState('ready'); // ready | loading | done
  const [progress] = useState(new Animated.Value(0));

  const startLoading = () => {
    setStatus('loading');
    Animated.timing(progress, {
      toValue: 1,
      duration: 6000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      setStatus('done');
      progress.setValue(0);
    });
  };

  const rotate = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <LinearGradient colors={['#0f0c29', '#302b63', '#24243e']} style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Phone Cleaner</Text>

        {status === 'ready' && (
          <TouchableOpacity style={styles.button} onPress={startLoading}>
            <Text style={styles.buttonText}>Start Cleaning</Text>
          </TouchableOpacity>
        )}

        {status === 'loading' && (
          <View style={styles.loaderContainer}>
            <Animated.View style={[styles.loader, { transform: [{ rotate }] }]} />
            <Text style={styles.loadingText}>Cleaning in progress...</Text>
          </View>
        )}

        {status === 'done' && (
          <View style={styles.doneContainer}>
            <Text style={styles.doneText}>🎉 Cleaning Complete!</Text>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: '#00fff7' }]}
              onPress={() => setStatus('ready')}
            >
              <Text style={styles.buttonText}>Done</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 300,
    padding: 30,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#00fff7',
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 25,
    letterSpacing: 1,
  },
  button: {
    backgroundColor: '#00fff7',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 30,
    shadowColor: '#00fff7',
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  buttonText: {
    color: '#0f0c29',
    fontSize: 16,
    fontWeight: '700',
  },
  loaderContainer: {
    alignItems: 'center',
  },
  loader: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 4,
    borderTopColor: '#00fff7',
    borderRightColor: 'transparent',
    borderBottomColor: '#ff00ff',
    borderLeftColor: 'transparent',
    marginBottom: 20,
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.8,
  },
  doneContainer: {
    alignItems: 'center',
  },
  doneText: {
    color: '#00fff7',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
