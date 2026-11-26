
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [mensaje, setMensaje] = useState('Conectando con el servidor...');
  const [error, setError] = useState('');

  useEffect(() => {
    const conectarBackend = async () => {
      try {
        const respuesta = await fetch(
          `${import.meta.env.VITE_API_URL}/`
        );

        if (!respuesta.ok) {
          throw new Error('Error al comunicarse con el Backend');
        }

        const datos = await respuesta.json();
        setMensaje(datos.mensaje);
      } catch (err) {
        setError(err.message);
        setMensaje('');
      }
    };

    conectarBackend();
  }, []);

  return (
    <div className="App">
      <h1>Mi Proyecto Nube</h1>

      <h2>Conexión Frontend - Backend</h2>

      {error ? (
        <p style={{ color: 'red' }}>
          Error: {error}
        </p>
      ) : (
        <p>{mensaje}</p>
      )}
    </div>
  );
}

export default App;
