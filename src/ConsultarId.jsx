import React, { useState } from 'react';
import axios from 'axios';

const ConsultarMaterialPorId = () => {
  const [id, setId] = useState('');
  const [material, setMaterial] = useState(null);
  const [error, setError] = useState('');

  const obtenerMaterialPorId = async () => {
    try {
      const response = await axios.get(`https://localhost:7280/api/libreriaMaterial/${id}`);
      setMaterial(response.data);
      setError('');
    } catch (err) {
      console.error(err);
      setMaterial(null);
      setError('❌ Error al consultar. Verifica el ID o que el servidor esté corriendo.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Consultar Material por ID</h2>

      <input
        type="text"
        placeholder="Ingresa el ID (UUID)"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ width: '300px', marginRight: '10px' }}
      />
      <button onClick={obtenerMaterialPorId}>Consultar</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {material && (
        <div style={{ marginTop: '20px' }}>
          <h3>📚 Detalles del Material:</h3>
          <p><strong>ID:</strong> {material.libreriaMaterialId}</p>
          <p><strong>Título:</strong> {material.titulo}</p>
          <p><strong>Fecha de Publicación:</strong> {new Date(material.fechaPublicacion).toLocaleDateString()}</p>
          <p><strong>ID del Autor:</strong> {material.autorLibro}</p>
        </div>
      )}
    </div>
  );
};

export default ConsultarMaterialPorId;
