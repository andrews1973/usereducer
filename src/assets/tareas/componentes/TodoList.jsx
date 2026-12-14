// state el estado y dispatch la funcion actualizadora y luego 3 parametros en el estado inicial
// la llamada al hook, el estado inicial y funcion inicializadora
// disptach recibe como argumento el action y el action es lo tiene type y payload

// cuando tarea esta finalizada cambiar el color de la tarea a gris
// crear todos
// todos
import { useReducer } from "react"
import { todoReducer } from "../reduces/todoReducer"

// funcion init que devuelve el estado inicial, si hay algo en el localStorage lo devuelve 
// sino devuelve un array vacio
const init = () => {
  return JSON.parse(localStorage.getItem('todos')) || [];
};

export const TodoList = () => {
// todos es el estado y dispatch es la funcion que actualiza el estado, 
// el estado inicial es un array vacio y la funcion init es la que inicializa el estado
// el esstado inicial aunque es un array vacio sera la funcion init la que inicializa el estado, 
// si hay algo en el localStorage lo devuelve sino devuelve un array vacio
  const [todos, dispatch] = useReducer(todoReducer, [], init) 

  const handleSubmit = (ev)=>{
    ev.preventDefault();

    const tarea = ev.target.todo.value.trim(); // recogemos el valor del input

    if(!tarea) return;

// newTodo es un objeto que tiene id y tarea, el id es unico y la tarea es lo que escriba el usuario en el form
    const newTodo = { 
      id: Date.now(), // devuelve un numero unico que representa la fecha y hora actual en milisegundos
      tarea: tarea,
  }

  // action es un objeto que tiene type y payload, el type es obligatorio y el payload es opcional
    const action = {
      type: 'add todo',
      payload: newTodo,
    }

    // dispatch es la funcion que actualiza el estado, recibe como argumento el action
    dispatch(action);
  }

  const handleNewTodo = (newTodo) => {
    
    // Crear action con type '[TODO] add todo' y hacer dispatch
  };

  const handleDeleteTodo = (id) => {
    const action = {
      type: 'delete todo',
      payload: id
    };
    dispatch(action);
  };

  const handleToggleTodo = (id) => {
    const action = {
      type: 'toggle todo',
      payload: id
    };
    dispatch(action);
  };

  return (
    <div>
      <h1>Todo List</h1>
      <hr />

      <form onSubmit={handleSubmit}>
        <input type="text" id="todo" name="todo" placeholder="Nueva tarea" />
        <button type="submit">Añadir</button>
      </form>

      <h2>Mostrar Tareas</h2>
      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            {item.tarea} -{' '}
            <button onClick={() => handleDeleteTodo(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}