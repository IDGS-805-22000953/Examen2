const API_URL = 'http://localhost:3001/canciones';

export const obtenerCanciones = async () => {
  const respuesta = await fetch(API_URL);
  if (!respuesta.ok) throw new Error('No se pudieron cargar las canciones');
  return await respuesta.json();
};


export const crearCancion = async (cancion) => {
  const respuesta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cancion),
  });
  if (!respuesta.ok) throw new Error('No se pudo crear la canción');
  return await respuesta.json();
};


export const eliminarCancion = async (id) => {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!respuesta.ok) throw new Error('No se pudo eliminar la canción');
  return id; 
};

export const actualizarCancion = async (id, cancionActualizada) => {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'PUT', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cancionActualizada),
    });
    if (!respuesta.ok) throw new Error('No se pudo actualizar la canción');
    return await respuesta.json(); 
};