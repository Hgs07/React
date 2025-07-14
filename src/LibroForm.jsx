import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './LibroForm.module.css';

const LibroForm = () => {
  const [libro, setLibro] = useState({
    titulo: '',
    fechaPublicacion: '',
    autorLibro: ''
  });

  const [errores, setErrores] = useState({
    titulo: '',
    fechaPublicacion: '',
    autorLibro: ''
  });

  const [libros, setLibros] = useState([]);
  const [idConsulta, setIdConsulta] = useState('');
  const [libroConsultado, setLibroConsultado] = useState(null);
  const [errorConsulta, setErrorConsulta] = useState('');

   const apiUrl = "https://localhost:32770/api/LibroMaterial";  
   //  const apiUrl = "http://10.94.225.49:8093/api/LibroMaterial";

  const obtenerLibros = async () => {
    try {
      const response = await axios.get(apiUrl);
      setLibros(response.data);
    } catch (error) {
      console.error("Error al obtener libros:", error);
    }
  };

  useEffect(() => {
    obtenerLibros();
  }, []);

  const validarFormulario = () => {
    let valido = true;
    const nuevosErrores = {
      titulo: '',
      fechaPublicacion: '',
      autorLibro: ''
    };

    // Validar título
    if (!libro.titulo.trim()) {
      nuevosErrores.titulo = 'El título del libro es requerido';
      valido = false;
    }

    // Validar fecha de publicación
    if (!libro.fechaPublicacion) {
      nuevosErrores.fechaPublicacion = 'La fecha de publicación es requerida';
      valido = false;
    } else {
      const fechaIngresada = new Date(libro.fechaPublicacion);
      const fechaActual = new Date();
      
      if (fechaIngresada > fechaActual) {
        nuevosErrores.fechaPublicacion = 'La fecha no puede ser futura';
        valido = false;
      }
    }

    // Validar ID del autor
    if (!libro.autorLibro.trim()) {
      nuevosErrores.autorLibro = 'El ID del autor es requerido';
      valido = false;
    } else if (!libro.autorLibro.trim(libro.autorLibro)) {
      nuevosErrores.autorLibro = 'El ID del autor debe ser numérico';
      valido = false;
    }

    setErrores(nuevosErrores);
    return valido;
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    try {
      await axios.post(apiUrl, libro);
      setLibro({ titulo: '', fechaPublicacion: '', autorLibro: '' });
      obtenerLibros();
      setErrores({ titulo: '', fechaPublicacion: '', autorLibro: '' }); // Limpiar errores
    } catch (error) {
      console.error("Error al guardar libro:", error);
    }
  };

  const consultarLibroPorId = async () => {
    try {
      const response = await axios.get(`${apiUrl}/${idConsulta}`);
      setLibroConsultado(response.data);
      setErrorConsulta('');
    } catch (error) {
      console.error("Error al consultar libro por ID:", error);
      setLibroConsultado(null);
      setErrorConsulta("❌ Libro no encontrado. Verifica el ID.");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>📚 Gestión de Libros</h1>
      
      {/* Sección para agregar nuevo libro */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>➕ Nuevo Libro</h2>
        <form onSubmit={manejarEnvio}>
          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Título del libro"
              className={`${styles.input} ${errores.titulo ? styles.errorInput : ''}`}
              value={libro.titulo}
              onChange={(e) => setLibro({ ...libro, titulo: e.target.value })}
            />
            {errores.titulo && <div className={styles.errorMessage}>{errores.titulo}</div>}
          </div>
          
          <div className={styles.formGroup}>
            <input
              type="datetime-local"
              className={`${styles.input} ${errores.fechaPublicacion ? styles.errorInput : ''}`}
              value={libro.fechaPublicacion}
              onChange={(e) => setLibro({ ...libro, fechaPublicacion: e.target.value })}
            />
            {errores.fechaPublicacion && <div className={styles.errorMessage}>{errores.fechaPublicacion}</div>}
          </div>
          
          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="ID del autor"
              className={`${styles.input} ${errores.autorLibro ? styles.errorInput : ''}`}
              value={libro.autorLibro}
              onChange={(e) => setLibro({ ...libro, autorLibro: e.target.value })}
            />
            {errores.autorLibro && <div className={styles.errorMessage}>{errores.autorLibro}</div>}
          </div>
          
          <button type="submit" className={styles.button}>Agregar Libro</button>
        </form>
      </div>

      {/* Resto del código permanece igual */}
      <div className={styles.divider} />

      {/* Sección para consultar libro por ID */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>🔍 Consultar Libro por ID</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Ingresa el ID del libro"
            className={styles.input}
            value={idConsulta}
            onChange={(e) => setIdConsulta(e.target.value)}
          />
          <button onClick={consultarLibroPorId} className={`${styles.button} ${styles.secondaryButton}`}>
            Buscar
          </button>
        </div>

        {errorConsulta && <div className={styles.error}>{errorConsulta}</div>}

        {libroConsultado && (
          <div className={styles.queryResult}>
            <h4>📘 Información del Libro</h4>
            <p><strong>ID:</strong> {libroConsultado.libreriaMaterialId}</p>
            <p><strong>Título:</strong> {libroConsultado.titulo}</p>
            <p><strong>Fecha de Publicación:</strong> {new Date(libroConsultado.fechaPublicacion).toLocaleDateString()}</p>
            <p><strong>Autor ID:</strong> {libroConsultado.autorLibro}</p>
          </div>
        )}
      </div>

      <div className={styles.divider} />

      {/* Sección para listar libros */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>📖 Lista de Libros</h2>
        <ul className={styles.bookList}>
          {libros.map((l) => (
            <li key={l.libreriaMaterialId} className={styles.bookItem}>
              <span className={styles.bookTitle}>{l.titulo}</span>
              <span className={styles.bookDate}>
                {new Date(l.fechaPublicacion).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LibroForm;