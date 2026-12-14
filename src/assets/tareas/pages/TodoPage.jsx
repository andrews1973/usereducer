
import { useReducer, useEffect } from "react";

import { todoReducer } from "../reduces/todoReducer";

import { Form } from "../componentes/Form";
import { TodoList } from "../componentes/TodoList";

// Recuperamos las tareas de localStorage.
const init = () => {
  return JSON.parse(localStorage.getItem('todos')) || [];
};

const TodoPage = () => {

  // Inicializamos el estado con useReducer.
  const [todos, dispatch] = useReducer(todoReducer, [], init);

  // Guardamos los cambios en localStorage.
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Añadir tarea.
  const handleNewTodo = (newTodo) => {
    dispatch({
      type: 'add todo',
      payload: newTodo,
    });
  };

  // Eliminar tarea.
  const handleDeleteTodo = (id) => {
    dispatch({
      type: 'delete todo',
      payload: id,
    });
  };

  // Cambiar estado de la tarea.
  const handleToggleTodo = (id) => {
    dispatch({
      type: 'toggle todo',
      payload: id,
    });
  };

  return (
    <main>
      <h1>Todo List</h1>

      <hr />

      <Form onNewTodo={handleNewTodo} />

      <TodoList
        todos={todos}
        handleDeleteTodo={handleDeleteTodo}
        handleToggleTodo={handleToggleTodo}
      />

    </main>
  );
};

export default TodoPage;

/*
<Form onNewTodo={handleNewTodo} />
Estamos pasando una función al componente Form mediante una prop llamada onNewTodo.
- onNewTodo: nombre de la prop que recibirá el hijo.
- handleNewTodo: función que tenemos definida en el padre.
¿Qué conseguimos? Que Form pueda avisar a TodoPage cuando se crea una nueva tarea.

<TodoList todos={todos} handleDeleteTodo={handleDeleteTodo} handleToggleTodo={handleToggleTodo} />
todos	Array de tareas para Mostrar las tareas.
handleDeleteTodo	Función	Eliminar una tarea.
handleToggleTodo	Función	Marcar una tarea como completada o pendiente.

1. Los datos y las funciones bajan: el padre pasa información y funciones a los hijos mediante props.
2. Las acciones suben: los hijos ejecutan las funciones recibidas para comunicar al padre qué acción quieren realizar.
Los hijos no necesitan conocer useReducer ni dispatch. Solamente necesitan recibir las funciones que les permiten solicitar cambios
*/
