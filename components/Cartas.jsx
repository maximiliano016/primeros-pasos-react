'use dom';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';

// cada icono por separado, asi no se cargan los miles de iconos del paquete
import ReactIcon from '@hugeicons/core-free-icons/ReactIcon';
import JavaIcon from '@hugeicons/core-free-icons/JavaIcon';
import DatabaseIcon from '@hugeicons/core-free-icons/DatabaseIcon';
import GitBranchIcon from '@hugeicons/core-free-icons/GitBranchIcon';
import CardSwap, { Card } from './CardSwap';

// contenido de cada carta
const TEMAS = [
  { titulo: 'React Native', texto: 'Una sola app para Android y iOS, probada en el celular con Expo Go.', fondo: '#1c1b19', icono: ReactIcon },
  { titulo: 'Java Web', texto: 'Servlets, JSP y JavaBeans corriendo sobre Tomcat.', fondo: '#e4572e', icono: JavaIcon },
  { titulo: 'MySQL', texto: 'Tablas, consultas y un DAO para no repetir código.', fondo: '#2f5d50', icono: DatabaseIcon },
  { titulo: 'Git', texto: 'Commits pequeños y ramas para no romper lo que ya funciona.', fondo: '#3b4a8c', icono: GitBranchIcon },
];

export default function Cartas({ dom }) {
  const [actual, setActual] = useState(0);

  return (

    // touchAction none para arrastrar las cartas sin que la pagina se mueva
    <div style={estilos.pantalla}>
      <div style={estilos.pila}>
        <CardSwap
          width={280}
          height={360}
          cardDistance={34}
          verticalDistance={40}
          delay={4500}
          skewAmount={4}
          cardRadius={14}
          onChange={setActual}
        >
          {TEMAS.map((tema, i) => (
            <Card key={tema.titulo}>
              <div style={{ ...estilos.carta, background: tema.fondo }}>
                <div style={estilos.arriba}>
                  <HugeiconsIcon icon={tema.icono} size={30} strokeWidth={1.6} />
                  <span style={estilos.numero}>0{i + 1}</span>
                </div>
                <div>
                  <h2 style={estilos.titulo}>{tema.titulo}</h2>
                  <p style={estilos.texto}>{tema.texto}</p>
                </div>
              </div>
            </Card>
          ))}
        </CardSwap>
      </div>

      {/* puntos que marcan la carta de adelante */}
      <div style={estilos.puntos}>
        {TEMAS.map((tema, i) => (
          <span key={tema.titulo} style={{ ...estilos.punto, ...(i === actual ? estilos.puntoActivo : null) }} />
        ))}
      </div>
      <p style={estilos.ayuda}>arrastra la carta o toca la de atrás</p>
    </div>
  );
}

const estilos = {
  pantalla: {
    width: '100vw',
    height: '100vh',
    background: '#f3efe6',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'system-ui, sans-serif',
    touchAction: 'none',
    overflow: 'hidden',
  },
  pila: {
    flex: 1,
    minHeight: 0,
  },
  carta: {
    height: '100%',
    padding: 24,
    boxSizing: 'border-box',
    color: '#f3efe6',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  arriba: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  numero: {
    fontSize: 14,
    fontWeight: 700,
    opacity: 0.6,
  },
  titulo: {
    margin: 0,
    fontSize: 32,
    fontWeight: 800,
    letterSpacing: -1,
  },
  texto: {
    margin: '8px 0 0',
    fontSize: 15,
    lineHeight: 1.4,
    opacity: 0.85,
  },
  puntos: {
    display: 'flex',
    justifyContent: 'center',
    gap: 6,
  },
  punto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    background: '#cfc9bc',
    transition: 'width 0.3s',
  },
  puntoActivo: {
    width: 22,
    background: '#1c1b19',
  },
  ayuda: {
    textAlign: 'center',
    fontSize: 12,
    color: '#a39e93',
    margin: '10px 0 24px',
  },
};
