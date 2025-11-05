import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Navigate } from 'react-router-dom';

export const Login = () => {
  //USE STATE
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [errorApi, setErrorApi] = useState('');
  const [cargandoSubmit, setCargandoSubmit] = useState(false);
  const [errores, setErrores] = useState({}); 

  const { iniciarSesion, isAuthenticated, cargando: cargandoAuth } = useAuth(); 
  const navigate = useNavigate();

  if (cargandoAuth) {
    return <div className="text-center mt-5">Cargando...</div>;
  }
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  
  const validarFormulario = () => {
    const nuevosErrores = {};
    if (!username.trim()) {
      nuevosErrores.username = 'El nombre de usuario es requerido';
    }
    if (!password.trim()) {
      nuevosErrores.password = 'La contraseña es requerida';
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setErrorApi('');
    setErrores({}); 

    
    if (!validarFormulario()) {
      return; 
    }

    setCargandoSubmit(true);

    const exito = await iniciarSesion(username, password);

    if (exito) {
      navigate('/'); 
    } else {
      setErrorApi('Usuario o contraseña incorrectos.');
      setCargandoSubmit(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Iniciar Sesión</h3>
              <form onSubmit={manejarSubmit}>
                {errorApi && (
                  <div className="alert alert-danger">{errorApi}</div>
                )}
                
               
                <div className="mb-3">
                  <label className="form-label">Usuario</label>
                  <input
                    type="text"
                    className={`form-control ${errores.username ? 'is-invalid' : ''}`}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  
                  />
                  {errores.username && (
                    <div className="invalid-feedback">{errores.username}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className={`form-control ${errores.password ? 'is-invalid' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {errores.password && (
                    <div className="invalid-feedback">{errores.password}</div>
                  )}
                </div>

                
                <button 
                  type="submit" 
                  className="btn btn-primary w-100"
                  disabled={cargandoSubmit}
                >
                  {cargandoSubmit ? 'Accediendo...' : 'Acceder'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};