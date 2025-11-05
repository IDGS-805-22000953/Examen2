import React, { useState, useEffect } from 'react';
import { useCanciones } from '../hooks/useCanciones';


const REGEX_DURACION = /^\d{1,2}:\d{2}$/; 
const REGEX_URL = /^(https|http):\/\/[^\s$.?#].[^\s]*$/; 

export const FormularioCancion = ({ cancionAEditar, onEdicionTerminada }) => {


  //USE STATE 
  const [titulo, setTitulo] = useState('');
  const [artista, setArtista] = useState('');
  const [duracion, setDuracion] = useState('');
  const [imagen, setImagen] = useState('');
  
  const [errores, setErrores] = useState({}); 
  
  const { agregarCancion, editarCancion } = useCanciones();
//USE EFFECT
  useEffect(() => {
    if (cancionAEditar) {
      setTitulo(cancionAEditar.titulo);
      setArtista(cancionAEditar.artista);
      setDuracion(cancionAEditar.duracion || '');
      setImagen(cancionAEditar.imagen || '');
      setErrores({}); 
    } else {
      limpiarFormulario();
    }
  }, [cancionAEditar]);

  const limpiarFormulario = () => {
    setTitulo('');
    setArtista('');
    setDuracion('');
    setImagen('');
    setErrores({});
  };

  //VALIDACIONES
  const validarFormularioCompleto = () => {
    const nuevosErrores = {};
    
   
    if (!titulo.trim()) nuevosErrores.titulo = 'El título es obligatorio';
    else if (titulo.length > 40) nuevosErrores.titulo = 'Máximo 40 caracteres';
    
    
    if (!artista.trim()) nuevosErrores.artista = 'El artista es obligatorio';
    else if (artista.length > 40) nuevosErrores.artista = 'Máximo 40 caracteres';

   
    if (duracion && !REGEX_DURACION.test(duracion)) {
      nuevosErrores.duracion = 'Formato inválido (ej. 3:45)';
    }

  
    if (imagen && !REGEX_URL.test(imagen)) {
      nuevosErrores.imagen = 'Debe ser una URL válida (ej. http://...)';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  
  const validarCampo = (e) => {
    const { name, value } = e.target;
    let error = '';

    switch (name) {
      case 'titulo':
        if (!value.trim()) error = 'El título es obligatorio';
        else if (value.length > 40) error = 'Máximo 40 caracteres';
        break;
      case 'artista':
        if (!value.trim()) error = 'El artista es obligatorio';
        else if (value.length > 40) error = 'Máximo 40 caracteres';
        break;
      case 'duracion':
        if (value && !REGEX_DURACION.test(value)) {
          error = 'Formato inválido (ej. 3:45)';
        }
        break;
      case 'imagen':
        if (value && !REGEX_URL.test(value)) {
          error = 'Debe ser una URL válida (ej. http://...)';
        }
        break;
      default:
        break;
    }
    setErrores(prevErrores => ({ ...prevErrores, [name]: error }));
  };


 const manejarSubmit = (e) => {
    e.preventDefault();
    if (!validarFormularioCompleto()) {
      console.log("Formulario inválido");
      return;
    }

    const datosFormulario = {
      titulo,
      artista,
      duracion,
      imagen: imagen || 'https://via.placeholder.com/300x200.png?text=Musica',
    };

    if (cancionAEditar) {
     
      const cancionActualizada = { ...cancionAEditar, ...datosFormulario };
      editarCancion(cancionAEditar.id, cancionActualizada);
      onEdicionTerminada(); 
    } else {
     
      agregarCancion(datosFormulario);
      limpiarFormulario(); 
    }
  };

  const manejarCancelar = () => {
    onEdicionTerminada();
  };

  return (
    <div className="card p-4 mb-4 shadow-sm">
      <h4 className="text-center mb-3">
        {cancionAEditar ? 'Editando Canción' : 'Agregar Nueva Canción'}
      </h4>
      <form onSubmit={manejarSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Título</label>
            <input
              type="text"
              name="titulo"
              className={`form-control ${errores.titulo ? 'is-invalid' : ''}`}
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              onBlur={validarCampo}
            />
            {errores.titulo && <div className="invalid-feedback">{errores.titulo}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Artista</label>
            <input
              type="text"
              name="artista"
              className={`form-control ${errores.artista ? 'is-invalid' : ''}`}
              value={artista}
              onChange={(e) => setArtista(e.target.value)}
              onBlur={validarCampo}
            />
            {errores.artista && <div className="invalid-feedback">{errores.artista}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Duración (ej. 3:45)</label>
            <input
              type="text"
              name="duracion"
              className={`form-control ${errores.duracion ? 'is-invalid' : ''}`}
              value={duracion}
              onChange={(e) => setDuracion(e.target.value)}
              onBlur={validarCampo}
            />
            {errores.duracion && <div className="invalid-feedback">{errores.duracion}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label">URL de Imagen (opcional)</label>
            <input
              type="text"
              name="imagen"
              className={`form-control ${errores.imagen ? 'is-invalid' : ''}`}
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              onBlur={validarCampo}
            />
            {errores.imagen && <div className="invalid-feedback">{errores.imagen}</div>}
          </div>
        </div>
        
        <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-3">
          {cancionAEditar && (
            <button 
              type="button" 
              className="btn btn-secondary me-md-2" 
              onClick={manejarCancelar}
            >
              Cancelar Edición
            </button>
          )}
          <button type="submit" className="btn btn-success">
            {cancionAEditar ? 'Guardar Cambios' : 'Agregar Canción'}
          </button>
        </div>
      </form>
    </div>
  );
};