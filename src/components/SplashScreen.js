import React from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Image
        // Depois trocaremos pela foto principal de vocês
        source={{ uri: 'https://placehold.co/300x300/f38ba8/11111b.png?text=Nos+Dois' }}
        style={styles.fotoCapa}
      />
      <Text style={styles.titulo}>Nossa História</Text>
      <Text style={styles.subtitulo}>Maio 2025 — Dezembro 2026</Text>

      <ActivityIndicator size="large" color="#f38ba8" style={styles.spinner} />
      <Text style={styles.carregandoTexto}>Preparando nossas memórias...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11111b',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  fotoCapa: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: '#f38ba8',
    marginBottom: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#cdd6f4',
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 15,
    color: '#a6adc8',
    marginBottom: 32,
  },
  spinner: {
    marginTop: 10,
  },
  carregandoTexto: {
    marginTop: 14,
    fontSize: 13,
    color: '#6c7086',
  },
});
