// El reducer recibe el estado actual y una acción que le manda dispatch (un objeto con propiedades type y payload).
// type es un string y es obligatorio, payload es opcional y trae datos que necesitamos como el id o el objeto tarea
// state es el estado actual que es el array con las tareas que tengamos en el
// Según el tipo de acción, devuelve un nuevo estado (un nuevo array con las tareas que haya).
// Es una función pura: no modifica el estado (array de tareas) original.
// lo importaremos en TodoPage desde donde enviamos las acciones a este reducer con dispatch

export const todoReducer = (state = [], { type, payload }) => {

  // Comprobamos qué acción se ha solicitado, esa accion la tenemos en type.
  switch (type) {

    case 'añadir tarea':
      // Añadimos una tarea creando un nuevo array con las ateriores mas esta nueva, payload en este caso trae la nueva tarea.
      return [...state, payload];

    case 'borrar tarea':
      // Eliminamos la tarea cuyo ID coincide con payload (payload en este caso trae un id) mediante filter que devuelve un nuevo array sin esa tarea.
      return state.filter((tarea) => tarea.id !== payload);

    case 'toggle estado tarea':
      // Recorremos las tareas y creamos un nuevo array con map.
      return state.map((tarea) => {

        // Si coincide el ID, invertimos el valor de done, 
        // recorremos cada tarea del array y las devolvemos 
        // si coincide el id de la tarea la devolvemos tambien pero cambiamos done, invertimos el valor de done de true a false o viceversa
        if (tarea.id === payload) {
          return { ...tarea, done: !tarea.done };
        }

        // Si no coincide, devolvemos la tarea sin cambios.
        return tarea;
      });

    default:
      // Si la acción no coincide, mantenemos el estado actual, el array actual de tareas.
      return state;
  }
};

