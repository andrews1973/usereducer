// el estado inicial es un array vacío, actions es un objeto que tiene type y payload, 
    // el type es obligatorio y el payload es opcional
export const todoReducer = (state = [], action) => { 
    
  switch (action.type) {
    case 'add todo':
      return [...state, action.payload];

    case 'delete todo':
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
};