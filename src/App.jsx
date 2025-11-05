import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login';
import { Canciones } from './pages/Canciones';
import { NotFound } from './pages/NotFound';
import { RutaProtegida } from './components/RutaProtegida';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/" 
        element={
          <RutaProtegida>
            <Canciones />
          </RutaProtegida>
        } 
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;