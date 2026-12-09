import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CARTA_FINAL } from '../data/memorias';

export default function ClosingLetter() {
  const [aberta, setAberta] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.subtitulo}>{CARTA_FINAL.subtitulo}</Text>
        <Text style={styles.titulo}>{CARTA_FINAL.titulo}</Text>

        {!aberta ? (
          <TouchableOpacity
            style={styles.botaoAbrir}
            activeOpacity={0.85}
            onPress={() => setAberta(true)}
          >
            <Text style={styles.botaoTexto}>Abrir Mensagem Final</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.cartaConteudo}>
            <Text style={styles.mensagem}>{CARTA_FINAL.mensagem}</Text>
            <Text style={styles.assinatura}>{CARTA_FINAL.assinatura}</Text>
          </View>
        )}
      </View>

      <Text style={styles.versao}>{CARTA_FINAL.versao}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 36,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#1e1e2e',
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: '#f38ba8',
    alignItems: 'center',
  },
  subtitulo: {
    fontSize: 12,
    fontWeight: '700',
    color: '#f38ba8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#cdd6f4',
    marginBottom: 16,
    textAlign: 'center',
  },
  botaoAbrir: {
    backgroundColor: '#f38ba8',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  botaoTexto: {
    color: '#11111b',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cartaConteudo: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#313244',
    paddingTop: 16,
  },
  mensagem: {
    fontSize: 15,
    lineHeight: 23,
    color: '#cdd6f4',
    textAlign: 'center',
    marginBottom: 16,
  },
  assinatura: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#f38ba8',
    textAlign: 'right',
  },
  versao: {
    marginTop: 16,
    fontSize: 12,
    color: '#6c7086',
  },
});
