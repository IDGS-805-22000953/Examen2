import { useContext } from 'react';
import { ContextoAuth } from '../context/ContextoAuth';

export const useAuth = () => {
  //USE CONTEXT
  const contexto = useContext(ContextoAuth);
  if (!contexto) {
    throw new Error('useAuth debe ser usado dentro de un ProveedorAuth');
  }
  return contexto;
};