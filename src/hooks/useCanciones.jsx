import { useContext } from 'react';
import { ContextoCanciones } from '../context/ContextoCanciones';

export const useCanciones = () => {
  //USE CONTEXT
  const contexto = useContext(ContextoCanciones);
  if (!contexto) {
    throw new Error('useCanciones debe ser usado dentro de un ProveedorCanciones');
  }
  return contexto;
};