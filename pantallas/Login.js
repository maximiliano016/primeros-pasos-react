import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

// credenciales quemadas
const USUARIO = 'estudiante';
const CLAVE = 'react2026';

export default function Login({ onEntrar }) {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [verClave, setVerClave] = useState(false);
  const [error, setError] = useState('');

  const ingresar = () => {
    if (usuario.trim() === '' || clave === '') {
      setError('llena los dos campos');
      return;
    }

    if (usuario.trim().toLowerCase() === USUARIO && clave === CLAVE) {
      setError('');
      onEntrar(usuario.trim());
    } else {
      setError('usuario o clave incorrectos');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.pantalla} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.contenido}>
        <Text style={styles.marca}>bitácora.</Text>
        <Text style={styles.titulo}>Hola de{'\n'}nuevo</Text>
        <Text style={styles.subtitulo}>Entra para ver lo que aprendí este semestre.</Text>

        <Text style={styles.etiqueta}>USUARIO</Text>
        <TextInput
          style={styles.input}
          value={usuario}
          onChangeText={setUsuario}
          placeholder="tu usuario"
          placeholderTextColor="#a39e93"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.etiqueta}>CLAVE</Text>
        <View style={styles.filaClave}>
          <TextInput
            style={[styles.input, styles.inputClave]}
            value={clave}
            onChangeText={setClave}
            placeholder="tu clave"
            placeholderTextColor="#a39e93"
            secureTextEntry={!verClave}
            onSubmitEditing={ingresar}
          />
          <Pressable onPress={() => setVerClave(!verClave)} hitSlop={10}>
            <Text style={styles.ver}>{verClave ? 'ocultar' : 'ver'}</Text>
          </Pressable>
        </View>

        {/* solo aparece si algo salio mal */}
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        <Pressable onPress={ingresar} style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}>
          <Text style={styles.botonTexto}>Entrar</Text>
          <Text style={styles.botonTexto}>→</Text>
        </Pressable>
      </View>

      <Text style={styles.pie}>proyecto de clase · v1.0</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#f3efe6',
    paddingHorizontal: 28,
    justifyContent: 'center',
  },
  contenido: {
    width: '100%',
  },
  marca: {
    fontSize: 15,
    fontWeight: '700',
    color: '#e4572e',
    marginBottom: 36,
  },
  titulo: {
    fontSize: 46,
    fontWeight: '800',
    color: '#1c1b19',
    lineHeight: 48,
    letterSpacing: -1.5,
  },
  subtitulo: {
    fontSize: 15,
    color: '#6b665c',
    marginTop: 10,
    marginBottom: 40,
  },
  etiqueta: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1c1b19',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: '#1c1b19',
    paddingVertical: 10,
    fontSize: 17,
    color: '#1c1b19',
    marginBottom: 26,
  },
  filaClave: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputClave: {
    flex: 1,
  },
  ver: {
    fontSize: 13,
    color: '#6b665c',
    textDecorationLine: 'underline',
    marginLeft: 12,
    marginBottom: 26,
  },
  error: {
    color: '#c0392b',
    fontSize: 14,
    marginTop: -12,
    marginBottom: 18,
  },
  boton: {
    backgroundColor: '#1c1b19',
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  botonPresionado: {
    backgroundColor: '#e4572e',
  },
  botonTexto: {
    color: '#f3efe6',
    fontSize: 16,
    fontWeight: '700',
  },
  pie: {
    position: 'absolute',
    bottom: 32,
    left: 28,
    fontSize: 12,
    color: '#a39e93',
  },
});
