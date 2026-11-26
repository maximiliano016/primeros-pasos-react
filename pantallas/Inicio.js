import { View, Text, Pressable, StyleSheet } from 'react-native';
import Cartas from '../components/Cartas';

export default function Inicio({ usuario, onSalir }) {
  return (
    <View style={styles.pantalla}>
      <View style={styles.cabecera}>
        <View>
          <Text style={styles.saludo}>hola, {usuario}</Text>
          <Text style={styles.titulo}>Temas de Estudio</Text>
        </View>
        <Pressable onPress={onSalir} hitSlop={10}>
          <Text style={styles.salir}>salir</Text>
        </Pressable>
      </View>

      {/* el componente de reactbits va dentro de un webview */}
      {/* useExpoDOMWebView false usa react-native-webview, */}
      {/* el de expo tira el error de DomWebView con tag al montar */}
      <Cartas dom={{ style: { flex: 1 }, scrollEnabled: false, useExpoDOMWebView: false }} />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#f3efe6',
  },
  cabecera: {
    paddingTop: 64,
    paddingHorizontal: 28,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  saludo: {
    fontSize: 14,
    color: '#e4572e',
    fontWeight: '700',
  },
  titulo: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1c1b19',
    letterSpacing: -1,
  },
  salir: {
    fontSize: 14,
    color: '#6b665c',
    textDecorationLine: 'underline',
    marginBottom: 6,
  },
});
