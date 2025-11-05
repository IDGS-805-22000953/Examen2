import React from 'react';

export const CancionCard = ({ cancion, alReproducir, alBorrar, alEditar }) => {
  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100 shadow-sm">
        <img
          src={cancion.imagen}
          className="card-img-top"
          alt={cancion.titulo}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5>{cancion.titulo}</h5>
          <p>{cancion.artista}</p>
          <p className="text-muted">{cancion.duracion}</p>
          <div className="mt-auto d-flex justify-content-between">
            <button
              className="btn btn-primary btn-sm"
              onClick={() => alReproducir(cancion)}
            >
              Reproducir
            </button>
            
            <div>
              <button
                className="btn btn-outline-secondary btn-sm me-2" 
                onClick={() => alEditar(cancion)}
              >
                Editar
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => alBorrar(cancion.id)}
              >
                Eliminar
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};