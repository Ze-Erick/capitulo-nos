import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
  Image,
  SafeAreaView,
  StatusBar,
  Animated,
  Platform,
  AppState,
} from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { DATA_INICIO_NAMORO, MUSICA_INFO, MEMORIAS } from './src/data/memorias';
import SplashScreen from './src/components/SplashScreen';
import TimelineCard from './src/components/TimelineCard';
import ClosingLetter from './src/components/ClosingLetter';

export default function App() {
  const [carregando, setCarregando] = useState(true);
  const [tempoJuntos, setTempoJuntos] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  const [fotoModal, setFotoModal] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const pausadoManualmenteRef = useRef(false);

  const player = useAudioPlayer(MUSICA_INFO.arquivo);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    if (!player) return;
    player.loop = true;
    player.play();
  }, [player]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (proximoEstado) => {
      if (!player) return;
      if (proximoEstado === 'background' || proximoEstado === 'inactive') {
        player.pause();
      } else if (proximoEstado === 'active' && !pausadoManualmenteRef.current) {
        player.play();
      }
    });

    return () => subscription.remove();
  }, [player]);

  const alternarMusica = () => {
    if (!player) return;
    if (status.playing) {
      pausadoManualmenteRef.current = true;
      player.pause();
    } else {
      pausadoManualmenteRef.current = false;
      player.play();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setCarregando(false);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim]);

  useEffect(() => {
    const inicio = new Date(DATA_INICIO_NAMORO).getTime();

    const atualizarContador = () => {
      const agora = Date.now();
      const diff = Math.max(0, agora - inicio);

      const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diff / 1000 / 60) % 60);
      const segundos = Math.floor((diff / 1000) % 60);

      setTempoJuntos({ dias, horas, minutos, segundos });
    };

    atualizarContador();
    const intervalo = setInterval(atualizarContador, 1000);
    return () => clearInterval(intervalo);
  }, []);

  if (carregando) {
    return (
      <>
        <StatusBar barStyle="light-content" backgroundColor="#11111b" />
        <SplashScreen />
      </>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#11111b" />

      <Animated.View style={[styles.conteudo, { opacity: fadeAnim }]}>
        <FlatList
          ref={flatListRef}
          data={MEMORIAS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.headerTitulo}>Capítulo Nós</Text>
              <Text style={styles.headerSubtitulo}>Cada momento ao seu lado desde Maio de 2025</Text>

              <View style={styles.contadorBox}>
                <View style={styles.contadorItem}>
                  <Text style={styles.contadorValor}>{tempoJuntos.dias}</Text>
                  <Text style={styles.contadorLabel}>dias</Text>
                </View>
                <View style={styles.contadorItem}>
                  <Text style={styles.contadorValor}>{tempoJuntos.horas}</Text>
                  <Text style={styles.contadorLabel}>horas</Text>
                </View>
                <View style={styles.contadorItem}>
                  <Text style={styles.contadorValor}>{tempoJuntos.minutos}</Text>
                  <Text style={styles.contadorLabel}>min</Text>
                </View>
                <View style={styles.contadorItem}>
                  <Text style={styles.contadorValor}>{tempoJuntos.segundos}</Text>
                  <Text style={styles.contadorLabel}>seg</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.playerBox}
                activeOpacity={0.85}
                onPress={alternarMusica}
              >
                <View style={styles.playerInfo}>
                  <Text style={styles.playerTitulo}>{MUSICA_INFO.titulo}</Text>
                  <Text style={styles.playerArtista}>{MUSICA_INFO.artista}</Text>
                </View>
                <View style={styles.playerBotao}>
                  <Text style={styles.playerBotaoTexto}>{status.playing ? 'Pausar' : 'Tocar'}</Text>
                </View>
              </TouchableOpacity>
            </View>
          }
          renderItem={({ item, index }) => (
            <TimelineCard
              item={item}
              isLast={index === MEMORIAS.length - 1}
              onPressImage={(memoria) => setFotoModal(memoria)}
            />
          )}
          ListFooterComponent={
            <View>
              <ClosingLetter />
              <TouchableOpacity
                style={styles.topoBotao}
                activeOpacity={0.85}
                onPress={() => flatListRef.current?.scrollToOffset({ offset: 0, animated: true })}
              >
                <Text style={styles.topoBotaoTexto}>Voltar ao topo ↑</Text>
              </TouchableOpacity>
            </View>
          }
        />
      </Animated.View>

      <Modal
        visible={!!fotoModal}
        transparent
        animationType="fade"
        onRequestClose={() => setFotoModal(null)}
      >
        <View style={styles.modalFundo}>
          {fotoModal && (
            <View style={styles.modalConteudo}>
              <Image source={fotoModal.imagem} style={styles.modalImagem} resizeMode="contain" />
              <Text style={styles.modalData}>{fotoModal.data}</Text>
              <Text style={styles.modalTitulo}>{fotoModal.titulo}</Text>
              <Text style={styles.modalDescricao}>{fotoModal.descricao}</Text>

              <TouchableOpacity style={styles.modalBotao} onPress={() => setFotoModal(null)}>
                <Text style={styles.modalBotaoTexto}>Fechar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11111b',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  conteudo: {
    flex: 1,
  },
  lista: {
    paddingVertical: 20,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  headerTitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#cdd6f4',
  },
  headerSubtitulo: {
    fontSize: 14,
    color: '#a6adc8',
    marginTop: 4,
    marginBottom: 16,
  },
  contadorBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#1e1e2e',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#313244',
    marginBottom: 12,
  },
  contadorItem: {
    alignItems: 'center',
  },
  contadorValor: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f38ba8',
  },
  contadorLabel: {
    fontSize: 12,
    color: '#a6adc8',
    marginTop: 2,
  },
  playerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e1e2e',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#313244',
  },
  playerInfo: {
    flex: 1,
    paddingRight: 12,
  },
  playerTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#cdd6f4',
  },
  playerArtista: {
    fontSize: 12,
    color: '#a6adc8',
    marginTop: 2,
  },
  playerBotao: {
    backgroundColor: '#f38ba8',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  playerBotaoTexto: {
    color: '#11111b',
    fontWeight: 'bold',
    fontSize: 12,
  },
  topoBotao: {
    alignSelf: 'center',
    backgroundColor: '#1e1e2e',
    borderWidth: 1,
    borderColor: '#313244',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    marginTop: 8,
    marginBottom: 24,
  },
  topoBotaoTexto: {
    color: '#f38ba8',
    fontWeight: 'bold',
    fontSize: 13,
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(17, 17, 27, 0.95)',
    justifyContent: 'center',
    padding: 20,
  },
  modalConteudo: {
    alignItems: 'center',
  },
  modalImagem: {
    width: '100%',
    height: 360,
    borderRadius: 16,
    marginBottom: 16,
  },
  modalData: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#f38ba8',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#cdd6f4',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalDescricao: {
    fontSize: 14,
    color: '#bac2de',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  modalBotao: {
    backgroundColor: '#f38ba8',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 20,
  },
  modalBotaoTexto: {
    color: '#11111b',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
