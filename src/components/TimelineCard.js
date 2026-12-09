import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function TimelineCard({ item, isLast, onPressImage }) {
  return (
    <View style={styles.row}>
      <View style={styles.timelineColumn}>
        <View style={styles.dot} />
        {!isLast && <View style={styles.line} />}
      </View>

      <View style={styles.card}>
        <Text style={styles.data}>{item.data}</Text>
        <Text style={styles.titulo}>{item.titulo}</Text>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onPressImage(item)}
        >
          <Image source={item.imagem} style={styles.imagem} resizeMode="cover" />
        </TouchableOpacity>

        <Text style={styles.descricao}>{item.descricao}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  timelineColumn: {
    alignItems: 'center',
    width: 24,
    marginRight: 12,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#f38ba8',
    marginTop: 6,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: '#313244',
    marginVertical: 4,
  },
  card: {
    flex: 1,
    backgroundColor: '#1e1e2e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#313244',
  },
  data: {
    fontSize: 12,
    fontWeight: '700',
    color: '#f38ba8',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#cdd6f4',
    marginBottom: 12,
  },
  imagem: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
  },
  descricao: {
    fontSize: 14,
    lineHeight: 20,
    color: '#bac2de',
  },
});
