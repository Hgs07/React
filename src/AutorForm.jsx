import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AutorForm.css'; // crea este archivo CSS o reutiliza estilos del libro

const AutorForm = () => {
  const [autor, setAutor] = useState({
    nombre: '',
    apellido: '',
    fechaNacimiento: ''
  });

  const [errores, setErrores] = useState({});
  const [autores, setAutores] = useState([]);
  const [idConsulta, setIdConsulta] = useState('');
  const [nombreConsulta, setNombreConsulta] = useState('');
  const [autorConsultado, setAutorConsultado] = useState(null);
  const [mensajeError, setMensajeError] = useState('');

  const apiUrl = "https://autorapimicro.somee.com/api/AutorControlador";

  const obtenerAutores = async () => {
    try {
      const res = await axios.get(apiUrl);
      setAutores(res.data);
    } catch (error) {
      console.error("Error al obtener autores", error);
    }
  };

  useEffect(() => {
    obtenerAutores();
  }, []);

  const validar = () => {
    const erroresTemp = {};
    let valido = true;

    if (!autor.nombre.trim()) {
      erroresTemp.nombre = "El nombre es obligatorio";
      valido = false;
    }
    if (!autor.apellido.trim()) {
      erroresTemp.apellido = "El apellido es obligatorio";
      valido = false;
    }
    if (!autor.fechaNacimiento) {
      erroresTemp.fechaNacimiento = "La fecha de nacimiento es obligatoria";
      valido = false;
    }

    setErrores(erroresTemp);
    return valido;
  };

  const enviarAutor = async (e) => {
    e.preventDefault();
    if (!validar()) return;

    try {
      await axios.post(apiUrl, autor);
      setAutor({ nombre: '', apellido: '', fechaNacimiento: '' });
      obtenerAutores();
    } catch (err) {
      console.error("Error al crear autor", err);
    }
  };

  const buscarPorId = async () => {
    try {
      const res = await axios.get(`${apiUrl}/${idConsulta}`);
      setAutorConsultado(res.data);
      setMensajeError('');
    } catch {
      setAutorConsultado(null);
      setMensajeError('❌ Autor no encontrado por ID');
    }
  };

  const buscarPorNombre = async () => {
    try {
      const res = await axios.get(`${apiUrl}/nombre/${nombreConsulta}`);
      setAutorConsultado(res.data);
      setMensajeError('');
    } catch {
      setAutorConsultado(null);
      setMensajeError('❌ Autor no encontrado por nombre');
    }
  };

  return (
    <div className="autor-container">
      <h1>✍️ Gestión de Autores</h1>

      <section className="seccion">
        <h2>➕ Nuevo Autor</h2>
        <form onSubmit={enviarAutor}>
          <input
            type="text"
            placeholder="Nombre"
            value={autor.nombre}
            onChange={(e) => setAutor({ ...autor, nombre: e.target.value })}
          />
          {errores.nombre && <span className="error">{errores.nombre}</span>}

          <input
            type="text"
            placeholder="Apellido"
            value={autor.apellido}
            onChange={(e) => setAutor({ ...autor, apellido: e.target.value })}
          />
          {errores.apellido && <span className="error">{errores.apellido}</span>}

          <input
            type="date"
            value={autor.fechaNacimiento}
            onChange={(e) => setAutor({ ...autor, fechaNacimiento: e.target.value })}
          />
          {errores.fechaNacimiento && <span className="error">{errores.fechaNacimiento}</span>}

          <button type="submit">Guardar Autor</button>
        </form>
      </section>

      <hr />

      <section className="seccion">
        <h2>🔍 Buscar Autor</h2>
        <div className="consulta-grupo">
          <input
            type="text"
            placeholder="ID del autor"
            value={idConsulta}
            onChange={(e) => setIdConsulta(e.target.value)}
          />
          <button onClick={buscarPorId}>Buscar por ID</button>
        </div>

        <div className="consulta-grupo">
          <input
            type="text"
            placeholder="Nombre del autor"
            value={nombreConsulta}
            onChange={(e) => setNombreConsulta(e.target.value)}
          />
          <button onClick={buscarPorNombre}>Buscar por Nombre</button>
        </div>

        {mensajeError && <p className="error">{mensajeError}</p>}
        {autorConsultado && (
          <div className="autor-info">
            <h4>Autor Encontrado:</h4>
            <p><strong>ID:</strong> {autorConsultado.autorLibroId}</p>
            <p><strong>Nombre:</strong> {autorConsultado.nombre} {autorConsultado.apellido}</p>
            <p><strong>Fecha de Nacimiento:</strong> {new Date(autorConsultado.fechaNacimiento).toLocaleDateString()}</p>
          </div>
        )}
      </section>

      <hr />

      <section className="seccion">
        <h2>📚 Lista de Autores</h2>
        <ul>
          {autores.map(a => (
            <li key={a.autorLibroId}>
              {a.nombre} {a.apellido} - {new Date(a.fechaNacimiento).toLocaleDateString()}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AutorForm;
