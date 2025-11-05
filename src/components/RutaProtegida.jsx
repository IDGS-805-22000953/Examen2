// src/components/RutaProtegida.js

import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Navigate } from 'react-router-dom';

export const RutaProtegida = ({ children }) => {
  const { isAuthenticated, cargando } = useAuth(); 
  if (cargando) {
    return <div className="text-center mt-5">Verificando sesión...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}