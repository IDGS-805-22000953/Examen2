import React, { createContext, useState, useContext, useEffect } from 'react';

// Contexto
export const ContextoAuth = createContext();

// Provider
export const ProveedorAuth = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cargando, setCargando] = useState(true); 

 
  const iniciarSesion = async (username, password) => {
    try {
      const respuesta = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!respuesta.ok) {
        const errorDatos = await respuesta.json();
        throw new Error(errorDatos.message || 'Error en el login');
      }

      const datos = await respuesta.json();
      
     
      localStorage.setItem('usuario', JSON.stringify(datos)); // GUARDO EN LOCALSTORAGE
      setUsuario(datos);
      setIsAuthenticated(true);
      return true;

    } catch (error) {
      console.error('Fallo el login:', error);
      setIsAuthenticated(false);
      return false;
    }
  };

  
  const cerrarSesion = () => {
    localStorage.removeItem('usuario'); 
    setUsuario(null);
    setIsAuthenticated(false);
  };

 //USE EFFECT
  useEffect(() => {
    try {
      const usuarioGuardado = localStorage.getItem('usuario');
      if (usuarioGuardado) {
        setUsuario(JSON.parse(usuarioGuardado));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Error al cargar sesión de localStorage", error);
      localStorage.removeItem('usuario');
    }
  
    setCargando(false); 
  }, []); 


  const valor = {
    isAuthenticated,
    usuario,
    cargando,
    iniciarSesion,
    cerrarSesion,
  };

 
  if (cargando) {
    return (
      <div className="text-center mt-5">
        <h3>Cargando sesión...</h3>
      </div>
    );
  }

  
  return <ContextoAuth.Provider value={valor}>{children}</ContextoAuth.Provider>;
};


export const useAuth = () => {
  const contexto = useContext(ContextoAuth);
  if (!contexto) {
    throw new Error('useAuth debe ser usado dentro de un ProveedorAuth');
  }
  return contexto;
};