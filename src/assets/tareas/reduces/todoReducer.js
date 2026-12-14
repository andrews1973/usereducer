// el reducer es una funcion que recibe el estado y una accion y devuelve un nuevo estado
// el reducer es una funcion pura, no debe modificar el estado original, sino que debe devolver un nuevo estado

export const todoReducer = (state = [], {type, payload}) => { 
// el state es el estado actual, action es la accion que se va a ejecutar
  switch (type) {
    case 'add todo':
      return [...state, payload];

    case 'delete todo':
      return state.filter((todo) => todo.id !== payload);

    case 'toggle todo':
      return state.map((todo) => {
        if (todo.id === payload) {  
          return { ...todo, done: !todo.done }; // Si coincide, devuelve una copia del objeto con done invertido.
        }
        return todo;
      });

    default:
      return state;
  }
};