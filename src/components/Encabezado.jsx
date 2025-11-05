import React from 'react';
import { useAuth } from '../hooks/useAuth';

export const Encabezado = () => {
  const { usuario, cerrarSesion } = useAuth();

  return (
    <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded shadow-sm">
      <div>
        <h1>Mi lista de canciones</h1>
        {usuario && <h3>Bienvenido, {usuario.firstName}</h3>}
      </div>
      <button className="btn btn-outline-danger" onClick={cerrarSesion}>
        Cerrar Sesión
      </button>
    </div>
  );
};