// El reducer recibe el estado actual y una acción.
// state es el estado actual que es el array con las tareas que tengamos en el
// Según el tipo de acción, devuelve un nuevo estado (un nuevo array con las tareas que haya).
// Es una función pura: no modifica el estado (array de tareas) original.
// lo importaremos en TodoPage

export const todoReducer = (state = [], { type, payload }) => {

  // Comprobamos qué acción se ha solicitado, esa accion la tenemos en type.
  switch (type) {

    case 'añadir tarea':
      // Añadimos una tarea creando un nuevo array.
      return [...state, payload];

    case 'borrar tarea':
      // Eliminamos la tarea cuyo ID coincide con payload mediante filter que devuelve un nuevo array sin esa tarea.
      return state.filter((tarea) => tarea.id !== payload);

    case 'toggle estado tarea':
      // Recorremos las tareas y creamos un nuevo array con map.
      return state.map((tarea) => {

        // Si coincide el ID, invertimos el valor de done, 
        // devolvemos cada tarea del array pero cambiamos su propiedad done si coincide con el id y si no....
        if (tarea.id === payload) {
          return { ...tarea, done: !tarea.done };
        }

        // Si no coincide, devolvemos la tarea sin cambios.
        return tarea;
      });

    default:
      // Si la acción no coincide, mantenemos el estado actual.
      return state;
  }
};