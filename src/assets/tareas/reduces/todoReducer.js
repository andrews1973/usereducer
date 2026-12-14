// el reducer es una funcion que recibe el estado y una accion y devuelve un nuevo estado
// el reducer es una funcion pura, no debe modificar el estado original, sino que debe devolver un nuevo estado

export const todoReducer = (state = [], {type, payload}) => { 
// el state es el estado actual, action es la accion que se va a ejecutar
  switch (type) {
    case 'add todo':
      return [...state, payload];

    case 'delete todo':
      return state.filter((todo) => todo.id !== payload);

    case 'update todo':
      return state.map((todo) => {
        if (todo.id === payload.id) {
          return { ...todo, tarea: payload.tarea };
        }
        return todo;
      });

    case 'toggle todo':
      return state.map((todo) => {
        if (todo.id === payload) {  
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      });

    default:
      return state;
  }
};