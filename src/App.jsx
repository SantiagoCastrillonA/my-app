import './App.css'

// Probablemente en tu archivo App.jsx

function App() {
  return (
    <div className="contenedor-principal">
      <h1>Perfil Profesional</h1>

      {/* INICIO DE LA TARJETA DE PRESENTACIÓN */}
      <div className="tarjeta">
        <div className="tarjeta-header">
          <h2>Santiago Castrillón Arbeláez</h2>
          <p className="profesion">Desarrolladora Full Stack</p>
        </div>

        <hr />

        <div className="tarjeta-body">
          <p><strong>Edad:</strong> 23 años</p>
          <p><strong>Ciudad:</strong> Armenia</p>
          <p className="estado-no-disponible"><strong>Estado:</strong> ❌ No disponible</p>
        </div>

        <hr />

        <div className="tarjeta-footer">
          <h3>Habilidades</h3>
          <p>React, JavaScript, CSS, Pyton, php, Bases de Datos (SQL y NoSQL)</p>
        </div>
      </div>
      {/* FIN DE LA TARJETA DE PRESENTACIÓN */}

    </div>
  );
}

export default App;