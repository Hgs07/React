// src/App.js
import React from 'react';
import LibroForm from './LibroForm';
import AutorForm from './AutorForm'; // 👈 importar el componente nuevo

function App() {
  return (
    <div className="App">
      <h1>📚 Sistema de Gestión</h1>

      <section>
        <LibroForm />
      </section>

      <hr />

      <section>
        <AutorForm /> {/* 👈 aquí se muestra el formulario de autores */}
      </section>
    </div>
  );
}

export default App;
