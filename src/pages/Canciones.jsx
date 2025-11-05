// src/pages/Canciones.js

import React, { useState, useMemo } from 'react';
import { useCanciones } from '../hooks/useCanciones';
import { Encabezado } from '../components/Encabezado';
import { CancionCard } from '../components/CancionCard';
import { FormularioCancion } from '../components/FormularioCancion';

function BarraBusqueda({ filtro, alBuscar }) {
  return (
    <div className="mb-3 text-center">
      <input
        className="form-control w-50 d-inline"
        placeholder="Buscar canción o artista"
        value={filtro}
        onChange={(e) => alBuscar(e.target.value)}
      />
    </div>
  );
}

export const Canciones = () => {
  const { estado, borrarCancion } = useCanciones();
  const { canciones, cargando, error } = estado;
  //Use state
  const [filtro, setFiltro] = useState("");
  const [actual, setActual] = useState(null); 
  
 
  const [cancionAEditar, setCancionAEditar] = useState(null);

 
  const cancionesFiltradas = useMemo(() => {
    return canciones.filter(
      (c) =>
        c.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
        c.artista.toLowerCase().includes(filtro.toLowerCase())
    );
  }, [canciones, filtro]);


  const reproducirCancion = (cancion) => {
    setActual(cancion);
  };

 
  const manejarSeleccionEditar = (cancion) => {
    setCancionAEditar(cancion);
   
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  
  const manejarEdicionTerminada = () => {
    setCancionAEditar(null);
  };

  return (
    <div className="container py-4">
      <Encabezado />
      <BarraBusqueda filtro={filtro} alBuscar={setFiltro} />

     
      {actual && (
        <div className="alert alert-info text-center">
          Ahora reproduciendo: <strong>{actual.titulo}</strong> de {actual.artista}
        </div>
      )}

      <FormularioCancion 
        cancionAEditar={cancionAEditar}
        onEdicionTerminada={manejarEdicionTerminada}
      />

      <hr className="my-4" />

      
      <h3 className="text-center mb-3">Tu Biblioteca</h3>
      {cargando && <div className="text-center">Cargando canciones...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="row">
        {!cargando && cancionesFiltradas.length === 0 && (
          <p className="text-center text-muted">No se encontraron canciones.</p>
        )}

        {cancionesFiltradas.map((cancion) => (
          <CancionCard
            key={cancion.id}
            cancion={cancion}
            alReproducir={reproducirCancion}
            alBorrar={borrarCancion}
            alEditar={manejarSeleccionEditar} 
          />
        ))}
      </div>
    </div>
  );
};