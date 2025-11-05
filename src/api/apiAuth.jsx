// src/api/apiAuth.js (ASEGÚRATE QUE ESTÉ ASÍ)

export const apiIniciarSesion = async (username, password) => {
  try {
    const respuesta = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        password,
      })
    });

    const datos = await respuesta.json();

    // --- LA VALIDACIÓN CRUCIAL ---
    if (!respuesta.ok) {
      throw new Error(datos.message || 'Error al iniciar sesión');
    }
    // ----------------------------

    return datos; 
    
  } catch (error) {
    console.error("Error en apiIniciarSesion:", error.message);
    throw error;
  }
};