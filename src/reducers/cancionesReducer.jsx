export const ACCIONES = {
  CARGAR_CANCIONES_EXITO: 'CARGAR_CANCIONES_EXITO',
  AGREGAR_CANCION_EXITO: 'AGREGAR_CANCION_EXITO',
  ELIMINAR_CANCION_EXITO: 'ELIMINAR_CANCION_EXITO',
  ACTUALIZAR_CANCION_EXITO: 'ACTUALIZAR_CANCION_EXITO',
  SET_ERROR: 'SET_ERROR',
  SET_CARGANDO: 'SET_CARGANDO'
};

export const estadoInicial = {
  canciones: [],
  cargando: true,
  error: null,
};

// Reducer
const cancionesReducer = (estado, accion) => {
  switch (accion.type) {
    case ACCIONES.CARGAR_CANCIONES_EXITO:
      return {
        ...estado,
        canciones: accion.payload,
        cargando: false,
        error: null,
      };
    case ACCIONES.AGREGAR_CANCION_EXITO:
      return {
        ...estado,
        canciones: [...estado.canciones, accion.payload],
        cargando: false,
      };
    case ACCIONES.ELIMINAR_CANCION_EXITO:
      return {
        ...estado,
        canciones: estado.canciones.filter(c => c.id !== accion.payload),
        cargando: false,
      };
    case ACCIONES.ACTUALIZAR_CANCION_EXITO:
      return {
        ...estado,
        cargando: false,
        canciones: estado.canciones.map(c => 
          c.id === accion.payload.id ? accion.payload : c
        ),
      };
    case ACCIONES.SET_ERROR:
      return {
        ...estado,
        error: accion.payload,
        cargando: false,
      };
    case ACCIONES.SET_CARGANDO:
      return {
        ...estado,
        cargando: true
      }
    default:
      return estado;
  }
};

export default cancionesReducer;