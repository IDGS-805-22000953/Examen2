import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './index.css';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';


// Importamos los proveedores de contexto
import { ProveedorAuth } from './context/ContextoAuth';
import { ProveedorCanciones } from './context/ContextoCanciones';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ProveedorAuth>
        <ProveedorCanciones>
          <App />
        </ProveedorCanciones>
      </ProveedorAuth>
    </BrowserRouter>
  </React.StrictMode>
);

