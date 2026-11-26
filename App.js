import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import Login from './pantallas/Login';
import Inicio from './pantallas/Inicio';

export default function App() {

  // null significa que nadie ha iniciado sesion
  const [usuario, setUsuario] = useState(null);

  return (
    <>
      {usuario === null
        ? <Login onEntrar={setUsuario} />
        : <Inicio usuario={usuario} onSalir={() => setUsuario(null)} />}
      <StatusBar style="dark" />
    </>
  );
}
