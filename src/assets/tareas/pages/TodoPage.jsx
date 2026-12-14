
import { useReducer, useEffect } from "react";

import { todoReducer } from "../reduces/todoReducer";

import { Form } from "../componentes/Form";
import { TodoList } from "../componentes/TodoList";

// Recuperamos las tareas de localStorage.
const init = () => {
  return JSON.parse(localStorage.getItem('todos')) || [];
};

export const TodoPage = () => {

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
