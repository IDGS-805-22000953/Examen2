import React, { createContext, useReducer, useEffect } from 'react';
import { obtenerCanciones } from '../api/apiCanciones';
import cancionesReducer, { ACCIONES, estadoInicial } from '../reducers/cancionesReducer';
export const ContextoCanciones = createContext();

export const ProveedorCanciones = ({ children }) => {
  //DISPATCH
  const [estado, dispatch] = useReducer(cancionesReducer, estadoInicial);
//USE EFFECT
  useEffect(() => {
    cargarCanciones();
  }, []); 

  const cargarCanciones = async () => {
    dispatch({ type: ACCIONES.SET_CARGANDO });
    try {
      const datos = await obtenerCanciones();
      dispatch({ type: ACCIONES.CARGAR_CANCIONES_EXITO, payload: datos });
    } catch (error) {
      dispatch({ type: ACCIONES.SET_ERROR, payload: error.message });
    }
  };


  const agregarCancion = (nuevaCancion) => {
    const cancionConId = { ...nuevaCancion, id: Date.now() }; 
    dispatch({ type: ACCIONES.AGREGAR_CANCION_EXITO, payload: cancionConId });
  };

  const borrarCancion = (id) => {
    dispatch({ type: ACCIONES.ELIMINAR_CANCION_EXITO, payload: id });
  };

  const editarCancion = (id, cancionActualizada) => {
    dispatch({ type: ACCIONES.ACTUALIZAR_CANCION_EXITO, payload: cancionActualizada });
  };

  const valor = {
    estado,
    agregarCancion,
    borrarCancion,
    editarCancion,
  };

  return (
    <ContextoCanciones.Provider value={valor}>
      {children}
    </ContextoCanciones.Provider>
  );
};